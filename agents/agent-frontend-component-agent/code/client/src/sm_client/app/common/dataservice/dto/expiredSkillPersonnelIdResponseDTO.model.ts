import { BaseDTO } from './baseDTO.model';
import { ExpiredSkillPersonnelIdInfoRespObj } from '../domain/expiredSkillPersonnelIdInfoRespObj.model';

export interface ExpiredSkillPersonnelIdResponseDTO extends BaseDTO {
    expiredPersonnelIdList?: ExpiredSkillPersonnelIdInfoRespObj[];
}