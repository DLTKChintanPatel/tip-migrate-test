'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ClauseCodeDeleteOrReactivateRequestDTO} from "src/sm_client/app/common/dataservice/dto/clauseCodeDeleteOrReactivateRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class RiClauseService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteOrReactivateClauseCode(params: ClauseCodeDeleteOrReactivateRequestDTO) {
    return this.angularDataService.deleteOrReactivateClauseCode(params);
        .pipe(map(response => response.body));
  }
}
