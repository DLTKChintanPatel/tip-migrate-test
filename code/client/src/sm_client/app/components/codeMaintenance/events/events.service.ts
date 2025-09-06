'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {EventUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventUpdateRequestDTO.model";

@Injectable({
    providedIn: 'root',
})

export class EventsService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateEvent(params: EventUpdateRequestDTO) {
        return this.angularDataService.saveUpdateEvent(params).pipe(
            map(response => response.body)
        );
    }

}
