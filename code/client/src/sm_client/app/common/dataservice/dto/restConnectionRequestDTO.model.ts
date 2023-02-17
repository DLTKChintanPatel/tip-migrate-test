import { BaseDTO } from '../dto/baseDTO.model';
export interface RestConnectionRequestDTO extends BaseDTO {
    webServiceUrl?: string;
    username?: string;
    password?: string;
    testUrl?: string;
}