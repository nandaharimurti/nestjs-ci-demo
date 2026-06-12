import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;
  let appService: AppService;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
    appService = app.get<AppService>(AppService);
  });

  it('harus mengembalikan "Hello World!"', () => {
    expect(appController.getHello()).toBe('Hello World!');
  });

  it('harus menjumlahkan dua angka dengan benar', () => {
    expect(appService.add(2, 3)).toBe(5);
    expect(appService.add(-1, 1)).toBe(0);
  });
});