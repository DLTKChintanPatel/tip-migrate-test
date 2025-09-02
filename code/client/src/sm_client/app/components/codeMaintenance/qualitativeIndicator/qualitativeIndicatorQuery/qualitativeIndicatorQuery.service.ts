'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import { CodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/codeRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class QualitativeIndicatorQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getQICCodesList(params: CodeRequestDTO) {
    return this.angularDataService.getQICCodesList(params);
        .pipe(map(response => response.body));
  }
}
