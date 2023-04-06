import { BaseDTO } from '../dto/baseDTO.model';
export interface TestInspectSerialRequestDTO extends BaseDTO {
    serialNumber?: string;
    partNumber?: string;
    businessUnit?: string;
}