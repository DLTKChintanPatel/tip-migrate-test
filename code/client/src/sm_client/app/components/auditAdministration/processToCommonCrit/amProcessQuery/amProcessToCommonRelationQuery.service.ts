'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {GetAmProccessCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/getAmProccessCodeListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class AmProcessToCommonRelationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getProcessListForCommToCommonRel(params : GetAmProccessCodeListRequestDTO){
    return this.angularDataService.getProcessListForProcessToCommonRel(params);
        .pipe(map(response => response.body));
  }
}
