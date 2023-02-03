import { BaseDTO } from '../dto/baseDTO.model';
import { LoginIdExportLicenseDTO } from '../dto/loginIdExportLicenseDTO.model';
export interface LoginIdExportLicenseResponseDTO extends BaseDTO {
    exportLicenseList?: LoginIdExportLicenseDTO[];
}