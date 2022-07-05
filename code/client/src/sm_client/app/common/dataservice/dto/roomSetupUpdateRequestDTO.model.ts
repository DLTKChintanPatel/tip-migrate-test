import { BaseRequestDTO } from "./baseRequestDTO.model";
import { TmRoomSetup } from "../domain/tmRoomSetup.model";


export interface RoomSetupUpdateRequestDTO extends BaseRequestDTO {
     roomSetupRecord?: TmRoomSetup;
     isNew?: boolean;
     reactivating?: boolean;
}