#!/usr/bin/env node
const { Command } = require('commander');
const chalk = require('chalk');

const program = new Command();

program
  .name('polymarket-cli')
  .description('CLI for Polymarket prediction markets')
  .version('1.0.0');

program
  .command('list')
  .description('List active markets')
  .action(() => {
    console.log(chalk.blue('Fetching Polymarket markets...\n'));
    // POC: Mock data
    const mockMarkets = [
      { id: '1', slug: 'btc-80k-eoy', question: 'Will BTC hit $80k by EOY?', volume: '$1.2M' },
      { id: '2', slug: 'eth-merge-success', question: 'Will ETH 2.0 merge succeed?', volume: '$890K' },
      { id: '3', slug: 'trump-2024', question: 'Will Trump win 2024?', volume: '$5.4M' }
    ];
    
    mockMarkets.forEach(m => {
      console.log(chalk.bold(m.question));
      console.log(chalk.gray(`  ID: ${m.id} | Volume: ${m.volume}`));
      console.log('');
    });
  });

program
  .command('show <marketId>')
  .description('Show market details')
  .action((marketId) => {
    console.log(chalk.blue(`Market ${marketId} details:\n`));
    console.log(chalk.green('YES:'), '62.3%', chalk.gray('($0.623)'));
    console.log(chalk.red('NO:'), '37.7%', chalk.gray('($0.377)'));
    console.log(chalk.gray('\n[POC: Using mock data. Connect to Polymarket CLOB API for live data]'));
  });

program.parse();
