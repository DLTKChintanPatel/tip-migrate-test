import { TmRoomSetup } from "../domain/tmRoomSetup.model";
import { BaseDTO } from "./baseDTO.model";



export interface RoomSetupUpdateResponseDTO extends BaseDTO {
    roomSetupRecord?: TmRoomSetup;
}