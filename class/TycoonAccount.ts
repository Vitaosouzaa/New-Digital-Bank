export abstract class TycoonAccount {
  private name: string;
  private accountNumber: number;
  private balance: number = 0;
  private status: boolean = true;

  constructor(name: string, accountNumber: number) {
    this.name = name;
    this.accountNumber = accountNumber;
  }

  getName = (): string => {
    return this.name;
  };

  deposit(value: number): number {
    if (this.validateStatus() && value > 0) {
      this.balance += value;
      console.log(`Depósito de R$${value} realizado com sucesso.`);
      return this.balance;
    } else {
      console.log(
        "Depósito não realizado. Verifique o status da conta ou o valor informado."
      );
      return this.balance;
    }
  }

  withdraw = (value: number): number => {
    if (this.validateStatus() && this.balance >= value && value > 0) {
      this.balance -= value;
      console.log(`Saque de R$${value} realizado com sucesso.`);
      return this.balance;
    } else {
      console.log(
        "Saque não realizado. Verifique o status da conta ou o saldo disponível."
      );
      return this.balance;
    }
  };

  getBalance = (): void => {
    console.log(`O saldo atual é : R$${this.balance}`);
  };

  private validateStatus = (): boolean => {
    if (this.status) {
      return this.status;
    }

    throw new Error("Account is invalid");
  };
}
