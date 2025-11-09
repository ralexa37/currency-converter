import readline from "readline";
import { convertCurrency } from "./converter.js";
import chalk from "chalk";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Valor: ", (amount) => {
  rl.question("Moeda de origem (ex: USD): ", (from) => {
    rl.question("Moeda de destino (ex: BRL): ", async (to) => {      
      const result = await convertCurrency(from, to, parseFloat(amount));
      console.log(chalk.green(`${amount} ${from} = ${result.toFixed(2)} ${to}`));
      rl.close();
    });
  });
});
