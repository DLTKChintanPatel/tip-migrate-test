import {BaseDTO} from './baseDTO.model'
import {DmDocumentResultDTO} from './dmDocumentResultDTO.model'

export interface DmDocumentListResultDTO extends BaseDTO{
    resultList: DmDocumentResultDTO[];
}