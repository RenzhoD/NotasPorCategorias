import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { NotesModule } from './notes/notes.module';
import { CategoriesModule } from './categories/categories.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) => {
    const username = configService.get('DB_USERNAME');
    const password = configService.get('DB_PASSWORD');
    
    const config: any = {
      type: 'mssql',
      host: configService.get('DB_HOST') || 'localhost',
      port: +configService.get('DB_PORT') || 1433,
      database: configService.get('DB_DATABASE'),
      options: {
        encrypt: false,
        trustServerCertificate: true,
        enableArithAbort: true,
      },
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    };
    
    // Agregar credenciales si existen
    if (username && password) {
      config.username = username;
      config.password = password;
    }
    
    return config;
  },
  inject: [ConfigService],
}),
    NotesModule,
    CategoriesModule,
  ],
})
export class AppModule {}