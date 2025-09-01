'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {EventListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventListRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class EventsQueryService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    getEventList(params: EventListRequestDTO) {
        return this.angularDataService.getEventList(params).pipe(
            map(response => response.body)
        );
    }

}
