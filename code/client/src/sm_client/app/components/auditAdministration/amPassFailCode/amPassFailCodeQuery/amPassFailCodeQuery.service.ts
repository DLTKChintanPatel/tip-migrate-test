'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {map} from "rxjs/operators";
import { AmPassFailCodesRequestDTO } from 'src/sm_client/app/common/dataservice/dto/AmPassFailCodesRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class AmPassFailCodeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getAmPassFailCodes(params: AmPassFailCodesRequestDTO) {
    return this.angularDataService.getAmPassFailCodes(params).pipe(
      map(response => response.body));
  }

}
