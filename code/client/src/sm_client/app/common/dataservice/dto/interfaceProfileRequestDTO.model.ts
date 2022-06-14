import { BaseDTO } from "./baseDTO.model";

export interface InterfaceProfileRequestDTO extends BaseDTO {
    businessUnit?: string;
    profileName?: string;
    mrpType?: string;
    mrpVersion?: string;
    interfaceDbType?: string;
    dbConnUrl?: string;
    schemaName?: string;
    schemaPassword?: string;
    deleteProfile?: Boolean;
    isCreating?: boolean;
    erpPropertiesString?: string;
    timeZoneId?: string;
    notifiTemplt?: string;
}