import {BaseInterface} from "../domain/baseInterface.model";

export interface RiCustomDataGetRequestDTO extends BaseInterface {
    elementId?: number[];
    risn?: number;
    businessUnit?: string;
}