'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ChangePriorityUpdateRequestDTO} from "src/sm_client/app/common/dataservice/dto/changePriorityUpdateRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class ChangePriorityService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteReactiveChangePriority(params: ChangePriorityUpdateRequestDTO) {
    return this.angularDataService.saveUpdateChangePriority(params);
        .pipe(map(response => response.body));
  }
}
