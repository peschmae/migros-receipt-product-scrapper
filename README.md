migros-scrapper
=================

A new CLI generated with oclif


[![oclif](https://img.shields.io/badge/cli-oclif-brightgreen.svg)](https://oclif.io)
[![Version](https://img.shields.io/npm/v/migros-scrapper.svg)](https://npmjs.org/package/migros-scrapper)
[![Downloads/week](https://img.shields.io/npm/dw/migros-scrapper.svg)](https://npmjs.org/package/migros-scrapper)


<!-- toc -->
* [Usage](#usage)
* [Commands](#commands)
<!-- tocstop -->
# Usage
<!-- usage -->
```sh-session
$ npm install -g migros-scrapper
$ migros-scrapper COMMAND
running command...
$ migros-scrapper (--version)
migros-scrapper/0.0.0 linux-x64 node-v24.12.0
$ migros-scrapper --help [COMMAND]
USAGE
  $ migros-scrapper COMMAND
...
```
<!-- usagestop -->
# Commands
<!-- commands -->
* [`migros-scrapper dump-products [FILE]`](#migros-scrapper-dump-products-file)
* [`migros-scrapper help [COMMAND]`](#migros-scrapper-help-command)
* [`migros-scrapper product [FILE]`](#migros-scrapper-product-file)
* [`migros-scrapper receipts [FILE]`](#migros-scrapper-receipts-file)

## `migros-scrapper dump-products [FILE]`

describe the command here

```
USAGE
  $ migros-scrapper dump-products [FILE] [-n <value>]

ARGUMENTS
  [FILE]  file to read

FLAGS
  -n, --name=<value>  name to print

DESCRIPTION
  describe the command here

EXAMPLES
  $ migros-scrapper dump-products
```

_See code: [src/commands/dump-products.ts](https://github.com/peschmae/migros-receipt-product-scrapper/blob/v0.0.0/src/commands/dump-products.ts)_

## `migros-scrapper help [COMMAND]`

Display help for migros-scrapper.

```
USAGE
  $ migros-scrapper help [COMMAND...] [-n]

ARGUMENTS
  [COMMAND...]  Command to show help for.

FLAGS
  -n, --nested-commands  Include all nested commands in the output.

DESCRIPTION
  Display help for migros-scrapper.
```

_See code: [@oclif/plugin-help](https://github.com/oclif/plugin-help/blob/v6.2.36/src/commands/help.ts)_

## `migros-scrapper product [FILE]`

describe the command here

```
USAGE
  $ migros-scrapper product [FILE] -p <value>

ARGUMENTS
  [FILE]  file to read

FLAGS
  -p, --productId=<value>  (required) product ID to fetch

DESCRIPTION
  describe the command here

EXAMPLES
  $ migros-scrapper product
```

_See code: [src/commands/product.ts](https://github.com/peschmae/migros-receipt-product-scrapper/blob/v0.0.0/src/commands/product.ts)_

## `migros-scrapper receipts [FILE]`

describe the command here

```
USAGE
  $ migros-scrapper receipts [FILE] [--startDate <value>] [--endDate <value>] [-o]

ARGUMENTS
  [FILE]  file to read

FLAGS
  -o, --outputToFile       output to file
      --endDate=<value>    end date in YYYY-MM-DD format
      --startDate=<value>  start date in YYYY-MM-DD format

DESCRIPTION
  describe the command here

EXAMPLES
  $ migros-scrapper receipts
```

_See code: [src/commands/receipts.ts](https://github.com/peschmae/migros-receipt-product-scrapper/blob/v0.0.0/src/commands/receipts.ts)_
<!-- commandsstop -->
