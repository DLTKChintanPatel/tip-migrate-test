'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {ClauseCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/clauseCodeListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class RiClauseQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  listClauseCodes(params: ClauseCodeListRequestDTO) {
    return this.angularDataService.listClauseCodes(params);
        .pipe(map(response => response.body));
  }
}
