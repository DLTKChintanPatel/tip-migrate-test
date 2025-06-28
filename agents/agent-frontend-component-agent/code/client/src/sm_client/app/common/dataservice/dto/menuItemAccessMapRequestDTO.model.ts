import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface MenuItemAccessMapRequestDTO extends BaseRequestDTO {
    loginId?: string;
    modules?: string[];
}