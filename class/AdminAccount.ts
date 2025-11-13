import { TycoonAccount } from "./TycoonAccount";

export class AdminAccount extends TycoonAccount {
  constructor(name: string, accountNumber: number) {
    super(name, accountNumber);
  }

  deposit = (value: number): number => {
    const bonus = 10;
    return super.deposit(value + bonus);
  };
}
