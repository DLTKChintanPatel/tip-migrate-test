import { BaseRequestDTO } from "./baseRequestDTO.model";


export interface RoomSetupListRequestDTO extends BaseRequestDTO {
     roomSetup?: string;
     roomSetupDesc?: string;

}