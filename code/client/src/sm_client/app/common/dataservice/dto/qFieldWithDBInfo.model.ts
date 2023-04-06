import { QFieldDTO } from '../dto/qFieldDTO.model';
export interface QFieldWithDBInfo extends QFieldDTO {
    dbField?: string;
}