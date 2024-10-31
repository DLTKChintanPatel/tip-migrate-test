import { BaseDTO } from '../dto/baseDTO.model';
export interface DbConnectionRequestDTO extends BaseDTO {
    dbConnUrl?: string;
    schemaName?: string;
    schemaPassword?: string;
    dbType?: string;
}