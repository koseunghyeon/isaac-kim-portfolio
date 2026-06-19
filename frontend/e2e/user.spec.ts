import { test, expect } from '@playwright/test'

test.describe('사용자 시나리오', () => {
  test('홈페이지에 이름과 히어로 섹션이 표시된다', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('김이삭')).toBeVisible()
    await expect(page.getByText('AI Engineer · LLM / MLOps')).toBeVisible()
    await expect(page.getByText('주요 프로젝트')).toBeVisible()
  })

  test('홈 → 프로젝트 목록 이동', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: '프로젝트 보기' }).click()
    await expect(page).toHaveURL('/projects')
    await expect(page.getByRole('heading', { name: '프로젝트' })).toBeVisible()
  })

  test('프로젝트 목록에 카드가 표시된다', async ({ page }) => {
    await page.goto('/projects')
    // 최소 1개 이상의 프로젝트 카드가 있어야 함
    const cards = page.locator('a[href^="/projects/"]')
    await expect(cards.first()).toBeVisible({ timeout: 8000 })
    const count = await cards.count()
    expect(count).toBeGreaterThanOrEqual(1)
  })

  test('프로젝트 카드 클릭 → 상세 페이지로 이동', async ({ page }) => {
    await page.goto('/projects')
    const firstCard = page.locator('a[href^="/projects/"]').first()
    await firstCard.waitFor({ timeout: 8000 })
    const href = await firstCard.getAttribute('href')
    await firstCard.click()
    await expect(page).toHaveURL(href!)
    // 상세 페이지에 "프로젝트 목록" 뒤로가기 링크가 있어야 함
    await expect(page.getByText('프로젝트 목록')).toBeVisible()
  })

  test('프로젝트 상세 페이지에 기술 스택과 역할이 표시된다', async ({ page }) => {
    await page.goto('/projects/1')
    await expect(page.getByText('기술 스택')).toBeVisible({ timeout: 8000 })
    // 카테고리 혹은 기간 중 하나가 보여야 함
    const hasContent = await page.locator('text=기간').isVisible() || await page.locator('text=역할').isVisible()
    expect(hasContent).toBeTruthy()
  })

  test('About 페이지에 이름과 경력 정보가 표시된다', async ({ page }) => {
    await page.goto('/about')
    await expect(page.getByText('김이삭 (Isaac Kim)')).toBeVisible({ timeout: 8000 })
    await expect(page.getByText('경력')).toBeVisible()
    await expect(page.getByText('㈜뉴럴웍스')).toBeVisible()
    await expect(page.getByText('학력')).toBeVisible()
    await expect(page.getByText('기술 스택')).toBeVisible()
  })

  test('내비게이션 링크가 모두 동작한다', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Projects' }).click()
    await expect(page).toHaveURL('/projects')
    await page.getByRole('link', { name: 'About' }).click()
    await expect(page).toHaveURL('/about')
    await page.getByRole('link', { name: 'Home' }).click()
    await expect(page).toHaveURL('/')
  })

  test('없는 경로는 홈으로 리다이렉트된다', async ({ page }) => {
    await page.goto('/nonexistent-path')
    await expect(page).toHaveURL('/')
  })
})
