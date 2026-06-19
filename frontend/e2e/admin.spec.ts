import { test, expect } from '@playwright/test'

const ADMIN_EMAIL = 'admin@isaac-ai.dev'
const ADMIN_PASSWORD = 'admin1234'

test.describe('관리자 시나리오', () => {
  test('로그인 페이지가 표시된다', async ({ page }) => {
    await page.goto('/admin/login')
    await expect(page.getByText('관리자 로그인')).toBeVisible()
    await expect(page.getByPlaceholder('admin@isaac-ai.dev')).toBeVisible()
  })

  test('잘못된 자격증명으로 로그인 실패 메시지가 나온다', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByPlaceholder('admin@isaac-ai.dev').fill('wrong@test.com')
    await page.getByPlaceholder('••••••••').fill('wrongpass')
    await page.getByRole('button', { name: '로그인' }).click()
    await expect(page.getByText('이메일 또는 비밀번호가 올바르지 않습니다')).toBeVisible({ timeout: 5000 })
  })

  test('올바른 자격증명으로 로그인 → 대시보드 이동', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByPlaceholder('admin@isaac-ai.dev').fill(ADMIN_EMAIL)
    await page.getByPlaceholder('••••••••').fill(ADMIN_PASSWORD)
    await page.getByRole('button', { name: '로그인' }).click()
    await expect(page).toHaveURL('/admin/dashboard', { timeout: 8000 })
    await expect(page.getByText('관리자 대시보드')).toBeVisible()
  })

  test('대시보드에 프로젝트 통계와 목록이 표시된다', async ({ page }) => {
    // 로그인 후 이동
    await page.goto('/admin/login')
    await page.getByPlaceholder('admin@isaac-ai.dev').fill(ADMIN_EMAIL)
    await page.getByPlaceholder('••••••••').fill(ADMIN_PASSWORD)
    await page.getByRole('button', { name: '로그인' }).click()
    await page.waitForURL('/admin/dashboard')

    await expect(page.getByText('전체 프로젝트')).toBeVisible()
    await expect(page.getByText('프로젝트 목록')).toBeVisible()
    // 시드된 4개 프로젝트 중 하나가 보여야 함
    await expect(page.getByText('LLM 기반 사내 지식 검색 시스템')).toBeVisible({ timeout: 8000 })
  })

  test('새 프로젝트 추가 → 목록에 나타난다', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByPlaceholder('admin@isaac-ai.dev').fill(ADMIN_EMAIL)
    await page.getByPlaceholder('••••••••').fill(ADMIN_PASSWORD)
    await page.getByRole('button', { name: '로그인' }).click()
    await page.waitForURL('/admin/dashboard')

    await page.getByRole('button', { name: '새 프로젝트' }).click()
    await expect(page.getByText('프로젝트 추가')).toBeVisible()

    const title = `테스트 프로젝트 ${Date.now()}`
    await page.locator('input').first().fill(title)
    await page.getByText('설명 *').locator('..').locator('textarea').fill('테스트용 프로젝트 설명입니다.')
    await page.getByRole('button', { name: '저장' }).click()

    await expect(page.getByText(title)).toBeVisible({ timeout: 8000 })
  })

  test('프로젝트 수정 → 변경 사항이 반영된다', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByPlaceholder('admin@isaac-ai.dev').fill(ADMIN_EMAIL)
    await page.getByPlaceholder('••••••••').fill(ADMIN_PASSWORD)
    await page.getByRole('button', { name: '로그인' }).click()
    await page.waitForURL('/admin/dashboard')

    // 첫 번째 수정 버튼 클릭
    await page.locator('[title="수정"]').first().waitFor({ timeout: 8000 })
    await page.locator('[title="수정"]').first().click()
    await expect(page.getByText('프로젝트 수정')).toBeVisible()

    // 제목 끝에 "(수정됨)" 추가
    const titleInput = page.locator('input').first()
    const currentTitle = await titleInput.inputValue()
    await titleInput.clear()
    const newTitle = currentTitle.replace('(수정됨)', '').trim() + ' (수정됨)'
    await titleInput.fill(newTitle)
    await page.getByRole('button', { name: '저장' }).click()

    await expect(page.getByText(newTitle)).toBeVisible({ timeout: 8000 })
  })

  test('프로젝트 삭제 → 목록에서 사라진다', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByPlaceholder('admin@isaac-ai.dev').fill(ADMIN_EMAIL)
    await page.getByPlaceholder('••••••••').fill(ADMIN_PASSWORD)
    await page.getByRole('button', { name: '로그인' }).click()
    await page.waitForURL('/admin/dashboard')

    // 첫 번째 행의 프로젝트 제목 저장
    const firstRow = page.locator('tbody tr').first()
    await firstRow.waitFor({ timeout: 8000 })
    const titleCell = firstRow.locator('td').first()
    const projectTitle = await titleCell.textContent()

    // 삭제 버튼 클릭, confirm 다이얼로그 자동 수락
    page.once('dialog', dialog => dialog.accept())
    await firstRow.locator('[title="삭제"]').click()

    // 삭제된 프로젝트가 목록에서 사라져야 함
    await expect(page.getByText(projectTitle!)).not.toBeVisible({ timeout: 8000 })
  })

  test('로그아웃 → 로그인 페이지로 이동', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByPlaceholder('admin@isaac-ai.dev').fill(ADMIN_EMAIL)
    await page.getByPlaceholder('••••••••').fill(ADMIN_PASSWORD)
    await page.getByRole('button', { name: '로그인' }).click()
    await page.waitForURL('/admin/dashboard')

    await page.getByRole('button', { name: '로그아웃' }).click()
    await expect(page).toHaveURL('/admin/login')
  })

  test('미인증 상태에서 대시보드 접근 시 로그인 페이지로 리다이렉트', async ({ page }) => {
    // localStorage 비워진 상태로 대시보드 접근
    await page.goto('/admin/dashboard')
    await expect(page).toHaveURL('/admin/login')
  })
})
