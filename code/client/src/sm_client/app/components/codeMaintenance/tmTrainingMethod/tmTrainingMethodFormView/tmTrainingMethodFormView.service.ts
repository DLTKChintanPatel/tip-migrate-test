'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { TrainingMethodUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/trainingMethodUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class TmTrainingMethodFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }

    saveUpdateTmTrainingMethod(params: TrainingMethodUpdateRequestDTO) {
        return this.angularDataService.saveUpdateTmTrainingMethod(params).pipe(
            map(response => response.body)
        )
    }
}

