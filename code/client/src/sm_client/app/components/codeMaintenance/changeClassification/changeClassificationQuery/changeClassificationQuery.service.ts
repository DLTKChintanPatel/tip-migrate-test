'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ChangeClassificationListRequestDTO} from "src/sm_client/app/common/dataservice/dto/changeClassificationListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class ChangeClassificationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getChangeClassificationList(params: ChangeClassificationListRequestDTO) {
    return this.angularDataService.getChangeClassificationList(params)
        .pipe(map(response => response.body));
  }
}
