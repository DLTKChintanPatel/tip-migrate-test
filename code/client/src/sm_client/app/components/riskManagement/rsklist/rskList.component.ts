import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";

export interface RskProcessQueryParams extends QueryRequestDTO {
    previewQuery?: boolean;
}