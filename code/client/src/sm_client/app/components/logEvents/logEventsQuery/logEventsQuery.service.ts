'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {map} from "rxjs/operators";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";
import {FailureModeUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/failureModeUpdateRequestDTO.model";
import {LogEventSummaryListRequestDTO} from "src/sm_client/app/common/dataservice/dto/logEventSummaryListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class LogEventsQueryService {
    angularDataService: AngularDataService;
    cachedEventTypeList: string[] = null;

    constructor(angularDataService: AngularDataService){
        this.angularDataService = angularDataService;
    }

    getEventList(params: EventListRequestDTO) {
        return this.angularDataService.getEventList(params)
            .pipe(map(response => response.body));
    }

    getLogEventSummaryList(params: LogEventSummaryListRequestDTO) {
        return this.angularDataService.getLogEventSummaryList(params)
            .pipe(map(response => response.body));
    }
}
