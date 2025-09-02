'use strict';
import { Injectable } from '@angular/core';
import { SkillClassificationListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/skillClassificationListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})

export class TmSkillClassificationQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getTmSkillClassificationList(params: SkillClassificationListRequestDTO) {
    return this.angularDataService.getTmSkillClassificationList(params);
  }

}
