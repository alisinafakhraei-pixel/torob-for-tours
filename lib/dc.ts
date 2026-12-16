// Minimal base class the ported logic extends: it reads this.state and calls this.setState.
export class DCLogic {
  state: any = {};
  setState: (patch: any) => void = () => {};
}
