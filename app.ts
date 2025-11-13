import { CompanyAccount } from "./class/CompanyAccount";
import { PeopleAccount } from "./class/PeopleAccount";
import { AdminAccount } from "./class/AdminAccount";

const peopleAccount: PeopleAccount = new PeopleAccount(1, "Vitor", 10);
peopleAccount.deposit(100);
console.log(peopleAccount);

const companyAccount: CompanyAccount = new CompanyAccount(
  "New Vision Bank",
  20
);
companyAccount.getLoan(100);
console.log(companyAccount);

const teste: PeopleAccount = new PeopleAccount(2, "carlos", 11);
teste.deposit(1000);
console.log(teste);
teste.withdraw(500);
console.log(teste);

const adminAccount: AdminAccount = new AdminAccount("Master", 12);
adminAccount.deposit(2000);
console.log(adminAccount);
