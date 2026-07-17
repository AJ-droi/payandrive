import 'reflect-metadata';
import { DataSource } from 'typeorm';
import configuration from '../config';
import { validateEnvironment } from '../config/env.validation';
import { createDataSourceOptions } from './typeorm.config';

validateEnvironment(configuration());

export default new DataSource(createDataSourceOptions());
