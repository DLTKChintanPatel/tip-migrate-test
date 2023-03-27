'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {EventListRequestDTO} from "../../../common/dataservice/dto/eventListRequestDTO.model";
import {FailureModeUpdateRequestDTO} from "../../../common/dataservice/dto/failureModeUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class LogEventsQueryService {
    angularDataService: AngularDataService;
    constructor(angularDataService: AngularDataService){
        this.angularDataService = angularDataService;
    }

    getEventList(params: EventListRequestDTO) {
        return this.angularDataService.getEventList(params)
            .pipe(map(response => response.body));
    }

    getLogEventSummaryList(params: FailureModeUpdateRequestDTO) {
        return this.angularDataService.getLogEventSummaryList(params)
            .pipe(map(response => response.body));
    }
}
