'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {ItemMasterRequestDTO} from "../../../../common/dataservice/dto/itemMasterRequestDTO.model";
import {
    GetRelatedSegmentListRequestDTO
} from "../../../../common/dataservice/dto/getRelatedSegmentListRequestDTO.model";
import {
    SaveUpdateRelatedSegmentRequestDTO
} from "../../../../common/dataservice/dto/saveUpdateRelatedSegmentRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class ItemMasterRelatedSegmentsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getAlternatePartListForItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getAlternatePartListForItemMaster(params).pipe(
            map(response => response.body)
        );
    }

    saveUpdateRelatedSegment(params: SaveUpdateRelatedSegmentRequestDTO) {
        return this.angularDataService.saveUpdateRelatedSegment(params).pipe(
            map(response => response.body)
        );
    }

    getRelatedSegmentList(params: GetRelatedSegmentListRequestDTO) {
        return this.angularDataService.getRelatedSegmentList(params).pipe(
            map(response => response.body)
        );
    }

}