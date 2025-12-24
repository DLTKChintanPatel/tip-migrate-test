'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { TrainingTypeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/trainingTypeUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class TmTrainingTypeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteOrReactivateSelectedRecord(params: TrainingTypeUpdateRequestDTO) {
    return this.angularDataService.saveUpdateTmTrainingType(params).pipe(
        map(response => response.body)
    )
}

}
