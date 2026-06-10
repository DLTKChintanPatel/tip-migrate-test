import { BaseInterface } from "../domain/baseInterface.model";

export interface CustomDataFieldDTO extends BaseInterface {
    elementId?: string;
    displayName?: string;
    dataType?: string;
}