import { TycoonAccount } from "./TycoonAccount";

export class CompanyAccount extends TycoonAccount {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber);
  }

  getLoan = (value: number): void => {
    if (!this["validateStatus"]()) {
      console.log("Operação negada: conta inativa.");
      return;
    }

    if (value <= 0) {
      console.log("Valor de empréstimo inválido.");
      return;
    }

    if (this["validateStatus"]() && value > 0) {
      this["balance"] += value;
      console.log("Loan realized");
    }
  };

  deposit = (value: number): number => {
    if (value <= 0) {
      console.log("Valor de depósito inválido.");
      return this["balance"];
    }

    this["balance"] += value;
    return this["balance"];
  };
}
