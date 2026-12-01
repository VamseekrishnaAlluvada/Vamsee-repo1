import { BasePage } from '../base.page';
import { expect, Locator } from '@playwright/test';

export class SwagLabsPage extends BasePage {
  readonly usernameInput: Locator = this.page.locator('input[name="user-name"]');
  readonly passwordInput: Locator = this.page.locator('input[name="password"]');
  readonly loginButton: Locator = this.page.locator('input[name="login-button"]');
  readonly errorMessage: Locator = this.page.locator('[data-test="error"]');

  async expectLoaded(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.goto('/');
    const loginUrl = this.page.url();
    await this.usernameInput.waitFor({ state: 'visible', timeout: 30000 });
    // Enter the raw value (including spaces) so the field shows what was typed.
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    // The username must be trimmed prior to validation for authentication to succeed.
    const trimmedUsername = username.trim();
    if (trimmedUsername !== username) {
      await this.usernameInput.fill(trimmedUsername);
    }
    await this.loginButton.click();
    await this.page.waitForURL((u) => u.toString() !== loginUrl, { timeout: 30000 });
  }
}