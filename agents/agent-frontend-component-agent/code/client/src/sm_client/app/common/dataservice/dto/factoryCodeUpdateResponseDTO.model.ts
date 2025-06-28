import { GFactoryCode } from "../domain/gFactoryCode.model";
import { BaseDTO } from "./baseDTO.model";

export interface FactoryCodeUpdateResponseDTO extends BaseDTO {
    factoryRecord?: GFactoryCode;
    message?: string;
    messageType?: string;
}