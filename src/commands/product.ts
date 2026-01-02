import { Args, Command, Flags } from '@oclif/core'
import { MigrosAPI } from "migros-api-wrapper";
import { IProductDetail } from 'migros-api-wrapper/dist/api/interfaces/products';

export default class Product extends Command {
  static override args = {
    file: Args.string({ description: 'file to read' }),
  }
  static override description = 'describe the command here'
  static override examples = [
    '<%= config.bin %> <%= command.id %>',
  ]
  static override flags = {
    // flag with a value (-p, --productId=VALUE)
    productId: Flags.string({ char: 'p', description: 'product ID to fetch', required: true }),
  }

  public async run(): Promise<void> {
    const { args, flags } = await this.parse(Product)

    const productId = flags.productId;
    this.log(`Fetching details for product ID: ${productId} from /home/peschmae/migros-api/migros-scrapper/src/commands/product.ts`)
    const guestInfo = await MigrosAPI.account.oauth2.getGuestToken();

    // Function to get product details by ID
    async function getProductDetails(productId: string): Promise<Record<string, any> | Array<IProductDetail>> {
      console.log("ID", productId)
      try {
        const productDetails = await MigrosAPI.products.productDisplay.getProductDetails({ migrosIds: productId }, { leshopch: guestInfo.token });
        return productDetails;
      } catch (error) {
        console.error(`Error fetching details for Product ID: ${productId}`, error.message);
      }
    }

    const productDetails = await getProductDetails(productId);
    if (productDetails) {
      if (productDetails instanceof Array) {
        for (const detail of productDetails) {
          console.log(`Product Detail: ${JSON.stringify(detail, null, 2)}`);
        }
      }

    } else {
      console.log(`Failed to fetch details for Product ID: ${productId}`);
    }
  }
}
