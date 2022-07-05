import {BaseRequestDTO} from "./baseRequestDTO.model";
import {ChSource} from "../domain/chSource.model";

export interface SourceCodeUpdateRequestDTO extends BaseRequestDTO {
    source?: ChSource;
    isNew?: boolean;
    isReactivating?: boolean;
}