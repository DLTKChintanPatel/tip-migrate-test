import { BaseDTO } from "./baseDTO.model";
import { TmRoomSetup } from "../domain/tmRoomSetup.model";

export interface RoomSetupListResponseDTO extends BaseDTO {
    roomSetupList?: TmRoomSetup[];
}