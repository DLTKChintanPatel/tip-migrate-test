'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GetTmJobCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getTmJobCodeListRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class TmJobToSkillQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  getTmJobCodeList(params: GetTmJobCodeListRequestDTO) {
    return this.angularDataService.getTmJobCodeList(params);
  }
}
