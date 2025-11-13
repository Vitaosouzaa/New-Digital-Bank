import { TycoonAccount } from "./TycoonAccount";

export class PeopleAccount extends TycoonAccount {
  doc_id: number;
  constructor(doc_id: number, name: string, accountNumber: number) {
    super(name, accountNumber);
    this.doc_id = doc_id;
  }
}
