import { UserLoginResponseDTO } from '../dto/userLoginResponseDTO.model';
export interface TraceableConfigurationGetRequestDTO extends UserLoginResponseDTO {
    ulLotCode?: string;
    ulsn?: number;
    serialNumber?: string;
    partNumber?: string;
    workOrder?: string;
    substWorkOrder?: string;
    traceBySerialNumber?: string;
    isSerialised?: boolean;
}