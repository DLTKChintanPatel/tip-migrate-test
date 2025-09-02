'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {EventLocationUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventLocationUpdateRequestDTO.model";
import {map} from "rxjs/operators";

@Injectable({
    providedIn: 'root',
})
  
export class EventLocationFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveEventLocation(params: EventLocationUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateEventLocation(params);
            .pipe(map(response => response.body));
    }
}

