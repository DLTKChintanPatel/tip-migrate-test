import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { SnEventPartNumberRel } from '../domain/snEventPartNumberRel.model';
export interface SaveUpdateEventPartNumberRelRequestDTO extends BaseRequestDTO {
    eventType?: string;
    eventPartNumberRelList?: SnEventPartNumberRel[];
}