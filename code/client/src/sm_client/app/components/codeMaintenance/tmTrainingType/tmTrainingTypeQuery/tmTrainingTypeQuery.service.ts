'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { TrainingTypeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/trainingTypeListRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class TmTrainingTypeQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getTmTrainingTypeList(params: TrainingTypeListRequestDTO) {
    return this.angularDataService.getTmTrainingTypeList(params);
  }

}
