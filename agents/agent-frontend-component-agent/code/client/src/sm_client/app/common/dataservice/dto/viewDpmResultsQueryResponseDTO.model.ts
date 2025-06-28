import { BaseDTO } from '../dto/baseDTO.model';
import { ViewDpmResultsResponse } from '../dto/viewDpmResultsResponse.model';
export interface ViewDpmResultsQueryResponseDTO extends BaseDTO {
    viewDpmResultsList?: ViewDpmResultsResponse[];
}