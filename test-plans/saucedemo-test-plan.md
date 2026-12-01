# SauceDemo test plan

## Application and test data

- Application: https://www.saucedemo.com/
- Each Playwright test runs in its own isolated browser context.
- Standard demo account: `standard_user` / `secret_sauce`.
- Locked-out demo account: `locked_out_user` / `secret_sauce`.
- Customer details used for checkout: Taylor Tester, postal code 10001.

Credentials can be overridden with `SAUCEDEMO_USERNAME` and `SAUCEDEMO_PASSWORD` environment variables.

## Scenarios

| ID | Scenario | Automated test | Tag |
|---|---|---|---|
| SD-01 | Successful login and inventory display | `saucedemo-successful-login.spec.ts` | `@smoke` |
| SD-02 | Invalid login validation | `saucedemo-invalid-login.spec.ts` | `@smoke` |
| SD-03 | Locked-out user cannot sign in | `saucedemo-invalid-login.spec.ts` | `@regression` |
| SD-04 | Add products and verify cart contents | `saucedemo-cart-contents.spec.ts` | `@smoke` |
| SD-05 | Remove a product from cart | `saucedemo-cart-contents.spec.ts` | `@regression` |
| SD-06 | Sort products by ascending price | `saucedemo-price-sort.spec.ts` | `@regression` |
| SD-07 | Complete checkout | `saucedemo-checkout.spec.ts` | `@smoke` |
| SD-08 | Checkout requires first name | `saucedemo-checkout.spec.ts` | `@regression` |

## Execution

```bash
npm run test:smoke
npm run test:regression
npm test
```

Tests should be independent and must not rely on execution order or shared browser state.
