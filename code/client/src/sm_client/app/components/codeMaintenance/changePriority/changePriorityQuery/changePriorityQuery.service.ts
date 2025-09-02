'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ChangePriorityListRequestDTO} from "src/sm_client/app/common/dataservice/dto/changePriorityListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class ChangePriorityQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getChangePriorityList(params: ChangePriorityListRequestDTO) {
    return this.angularDataService.getChangePriorityList(params);
        .pipe(map(response => response.body));
  }
}
