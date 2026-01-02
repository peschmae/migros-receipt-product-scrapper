import { Args, Command, Flags } from '@oclif/core'
import * as fs from 'fs';
import { MigrosAPI, ILoginCookies } from 'migros-api-wrapper'
import { IProductDetail } from 'migros-api-wrapper/dist/api/interfaces/products';

export default class DumpProducts extends Command {
  static override args = {
    file: Args.string({ description: 'file to read' }),
  }
  static override description = 'describe the command here'
  static override examples = [
    '<%= config.bin %> <%= command.id %>',
  ]
  static override flags = {
    name: Flags.string({ char: 'n', description: 'name to print' }),
  }

  public async run(): Promise<void> {
    const loginCookies: ILoginCookies = {
      __VCAP_ID__: "<REPLACE_ME>",
      MDID: "<REPLACE_ME>",
      JSESSIONID: "<REPLACE_ME>",
      CSRF: "<REPLACE_ME>",
      hl: "de_CH",
    }

    const receipts = await MigrosAPI.account.cumulus.getCumulusReceipts({ "dateFrom": new Date("2025-01-01") }, loginCookies);
    console.log("Number of receipts fetched:", receipts.length);

    var products = new Map<string, string>();

    for (const receipt of receipts) {
      console.log(`Fetching details for receipt with transaction ID: ${receipt.transactionId}`);
      const receiptDetails = await MigrosAPI.account.cumulus.getCumulusReceiptProducts({ transactionId: receipt.transactionId }, loginCookies);

      if (typeof receiptDetails === 'string') {
        console.log(`Receipt details is a string: ${receiptDetails}`);
        continue;
      }
      for (const category in receiptDetails) {

        receiptDetails[category].forEach(item => {
          if (!products.has(item.id)) {
            products.set(item.id, item.name);
          }
        });

      }

      // sleep for 1 second to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    console.log("Unique products across all receipts:");
    for (const [id, productName] of products) {
      console.log(`Product ID: ${id}, Name: ${productName}`);
    }

    const guestInfo = await MigrosAPI.account.oauth2.getGuestToken();

    // Function to get product details by ID
    async function getProductDetails(migrosId: string): Promise<Record<string, any> | Array<IProductDetail>> {
      console.log("ID", migrosId)
      try {
        const productDetails = await MigrosAPI.products.productDisplay.getProductDetails({ migrosIds: migrosId }, { leshopch: guestInfo.token });
        return productDetails;
      } catch (error) {
        console.error(`Error fetching details for Product ID: ${migrosId}`, error.message);
      }
    }

    let productDetails = [];

    for (const [migrosIds, name] of products) {
      console.log(`Fetching details for product ID: ${migrosIds} (${name})`);
      const details = await getProductDetails(migrosIds);
      if (details) {
        if (details instanceof Array) {
          for (const detail of details) {
            productDetails.push(detail);
          }
        }
      } else {
        console.log(`Failed to fetch details for Product ID: ${migrosIds}`);
      }

      // sleep for 1 second to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    // write to file
    fs.writeFileSync('products.json', JSON.stringify(productDetails, null, 2));


  }
}
