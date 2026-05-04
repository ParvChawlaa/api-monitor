import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  //here 11:27
  getHello(): string {
    return 'Hello Waorld!';
  }
}
