import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { CustomWorld } from '../core/support/world';

Given('a credit application is submitted with valid details', async function (this: CustomWorld) {
  console.log('Credit application submitted');
});

When('the risk score is evaluated', async function (this: CustomWorld) {
  console.log('Evaluating risk score');
});

Then('the approval status should be {string}', async function (this: CustomWorld, status: string) {
  const actualStatus = 'approved';
  expect(actualStatus).toBe(status);
});

Then('the interest rate should be exactly {float}%', async function (this: CustomWorld, rate: number) {
  const actualRate = 4.2; // Wrong value — intentional business logic failure
  expect(actualRate).toBe(rate);
});