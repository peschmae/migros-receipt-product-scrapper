import { Args, Command, Flags } from '@oclif/core'
import { MigrosAPI, ILoginCookies } from 'migros-api-wrapper'

export default class Receipts extends Command {
  static override args = {
    file: Args.string({ description: 'file to read' }),
  }
  static override description = 'describe the command here'
  static override examples = [
    '<%= config.bin %> <%= command.id %>',
  ]

  static override flags = {
    startDate: Flags.string({ description: 'start date in YYYY-MM-DD format', required: false }),
    endDate: Flags.string({ description: 'end date in YYYY-MM-DD format', required: false }),
    outputToFile: Flags.boolean({ char: 'o', description: 'output to file', required: false, default: false }),
  }

  public async run(): Promise<void> {

    const { args, flags } = await this.parse(Receipts)

    const startDate = flags.startDate ? new Date(flags.startDate) : new Date("2025-12-01");
    const endDate = flags.endDate ? new Date(flags.endDate) : new Date("2025-12-31");
    const outputToFile = flags.outputToFile;

    console.log(`Fetching receipts from ${startDate.toISOString().split('T')[0]} to ${endDate.toISOString().split('T')[0]}`);

    const loginCookies: ILoginCookies = {
      __VCAP_ID__: "<REPLACE_ME>",
      MDID: "<REPLACE_ME>",
      JSESSIONID: "<REPLACE_ME>",
      CSRF: "<REPLACE_ME>",
      hl: "de_CH",
    }

    const receipts = await MigrosAPI.account.cumulus.getCumulusReceipts(
      { "dateFrom": startDate, "dateTo": endDate }, loginCookies);
    console.log("Number of receipts fetched:", receipts.length);

    if (outputToFile) {
      const fs = await import('fs');
      const fileName = `receipts_${startDate.toISOString().split('T')[0]}_to_${endDate.toISOString().split('T')[0]}.json`;
      fs.writeFileSync(fileName, JSON.stringify(receipts, null, 2));
      console.log(`Receipts written to file: ${fileName}`);
    }

    var receiptDetailList = [];

    for (const receipt of receipts) {
      console.log(`Fetching details for receipt with transaction ID: ${receipt.transactionId}`);
      const receiptDetails = await MigrosAPI.account.cumulus.getCumulusReceiptProducts({ transactionId: receipt.transactionId }, loginCookies);
      receiptDetailList.push(receiptDetails);
      console.log(`Receipt Details: ${JSON.stringify(receiptDetails, null, 2)}`);
    }

    if (outputToFile) {
      const fs = await import('fs');
      const fileName = `receipt_details_${startDate.toISOString().split('T')[0]}_to_${endDate.toISOString().split('T')[0]}.json`;
      fs.writeFileSync(fileName, JSON.stringify(receiptDetailList, null, 2));
      console.log(`Receipt details written to file: ${fileName}`);
    }


  }
}
