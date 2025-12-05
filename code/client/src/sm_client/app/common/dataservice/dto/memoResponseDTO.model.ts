import { MemoRequestDTO } from './memoRequestDTO.model';

export interface MemoResponseDTO extends MemoRequestDTO {
    text?: string;
    memoHtml?: string;
    ipMemoTextPk?: number;
}