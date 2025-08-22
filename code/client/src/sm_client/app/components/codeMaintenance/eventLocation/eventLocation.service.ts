// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {ChangePriorityUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/changePriorityUpdateRequestDTO.model";
import {map} from "rxjs/operators";
import {EventLocationUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/eventLocationUpdateRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class EventLocationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteReactiveEventLocation(params: EventLocationUpdateRequestDTO) {
    return this.angularDataService.saveOrUpdateEventLocation(params)
        .pipe(map(response => response.body));
  }
}
