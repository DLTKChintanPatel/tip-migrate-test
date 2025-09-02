'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import {SourceCodeListRequestDTO} from "src/sm_client/app/common/dataservice/dto/sourceCodeListRequestDTO.model";

@Injectable({
  providedIn: 'root',
})

export class SourceCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getSourceCodeList(params: SourceCodeListRequestDTO) {
    return this.angularDataService.getSourceCodeList(params);
        .pipe(map(response => response.body));
  }
}
