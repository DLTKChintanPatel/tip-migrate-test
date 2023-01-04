import { MemoRequestDTO } from './MemoRequestDTO.model';

export interface MemoResponseDTO extends MemoRequestDTO {
    text?: string;
    memoHtml?: string;
    ipMemoTextPk?: number;
}