import {Injectable} from "@angular/core";
import {AngularDataService} from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {
    GetEventSegmentRelListRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getEventSegmentRelListRequestDTO.model";
import {
    SaveUpdateEventSegmentRelRequestDTO
} from "src/sm_client/app/common/dataservice/dto/saveUpdateEventSegmentRelRequestDTO.model";
import {
    GetEventSegmentRelPartsRequestDTO
} from "src/sm_client/app/common/dataservice/dto/getEventSegmentRelPartsRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class EventsSegmentRelationService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getEventSegmentRelList(params: GetEventSegmentRelListRequestDTO) {
        return this.angularDataService.getEventSegmentRelList(params).pipe(
            map(response => response.body)
        );
    }
    saveUpdateEventSegmentRel(params: SaveUpdateEventSegmentRelRequestDTO) {
        return this.angularDataService.saveUpdateEventSegmentRel(params).pipe(
            map(response => response.body)
        );
    }
    getEventSegmentRelParts(params: GetEventSegmentRelPartsRequestDTO) {
        return this.angularDataService.getEventSegmentRelParts(params).pipe(
            map(response => response.body)
        );
    }
}
