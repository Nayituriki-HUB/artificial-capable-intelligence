
export enum Sender {
  User = 'user',
  ACI = 'aci',
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
}
