'use strict';
import {Injectable} from "@angular/core";
import {AngularDataService} from "../../../../common/dataservice/angularDataService.service";
import {
    TraceableIndenturedListsRequestDTO
} from "../../../../common/dataservice/dto/traceableIndenturedListsRequestDTO.model";
import {map} from "rxjs/operators";
import {TipGridColumn} from "../../../tipBasicComponents/grid/grid.types";
import {updateGSerialAssignRequestDTO} from "../../../../common/dataservice/dto/updateGSerialAssignRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class TcManageIndentureService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    updateGSerialAssign(params: updateGSerialAssignRequestDTO) {
        return this.angularDataService.updateGSerialAssign(params)
            .pipe(map(response => response.body));
    }

    getIndentureGridColumns(lang : Map<string, string>) : Array<TipGridColumn> {
        let columns: Array<TipGridColumn> = [];

    }
}