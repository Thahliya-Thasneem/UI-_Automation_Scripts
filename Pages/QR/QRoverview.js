export class DashboardPage {
  constructor(page) {
    this.page = page;

    this.allStoresBtn = page.getByRole('button', { name: 'All Store(s)' });
    this.okButton = page.getByRole('button', { name: 'OK' });
    this.datePickerBtn = page.locator('[aria-label*="December"]');
    this.applyButton = page.getByRole('button', { name: 'Apply' });
    this.searchStoreInput = page.getByRole('textbox', { name: 'Search store...' });
    this.ratingsDropdown = page.getByRole('combobox', { name: 'All Ratings' });
  }

  async selectStore(storeName) {
    await this.allStoresBtn.first().click();
    await this.searchStoreInput.fill(storeName);
    await this.page.getByText(storeName, { exact: true }).click();
    await this.okButton.click();
  }

  async selectRating(rating) {
    await this.ratingsDropdown.click();
    await this.page.getByRole('option', { name: rating }).click();
  }

  async selectDate(day) {
    await this.datePickerBtn.first().click();
    await this.page.getByRole('gridcell', { name: day, exact: true }).click();
    await this.applyButton.click();
  }
}
