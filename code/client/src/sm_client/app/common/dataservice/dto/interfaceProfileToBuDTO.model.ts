import { BaseDTO } from "./baseDTO.model";
import { GInterfaceProfile } from "../domain/gInterfaceProfile.model";

export interface InterfaceProfileToBuDTO extends GInterfaceProfile {
    businessUnit?: string; 
}