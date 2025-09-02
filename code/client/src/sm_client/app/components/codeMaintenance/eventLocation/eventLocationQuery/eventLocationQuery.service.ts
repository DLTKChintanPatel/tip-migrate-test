'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {EventLocationListRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventLocationListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class EventLocationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getEventLocationList(params: EventLocationListRequestDTO) {
    return this.angularDataService.getEventLocationListForCodeMaintenance(params);
        .pipe(map(response => response.body));
  }
}
