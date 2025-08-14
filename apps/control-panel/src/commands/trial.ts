import { Injectable } from '@nestjs/common';
import { Command, ConsoleIO } from '@squareboat/nest-console';

@Injectable()
@Command('seed:admin', { desc: 'Seed Admin' })
export class TestCommand {
  constructor() {}
  public async handle(_cli: ConsoleIO): Promise<void> {
    _cli.success('command is working');
  }
}
