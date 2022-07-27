// LINT_TAG 844590BE7C5BC94E76731EB79338BE855FAB0BBAE377F4C511398A90EF9789BE
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { SampleMethodUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sampleMethodUpdateRequestDTO.model';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';

@Injectable({
    providedIn: 'root',
})
  
export class SampleMethodFormViewService {
    angularDataService: AngularDataService;

    constructor(angularDataService: AngularDataService) {
        this.angularDataService = angularDataService;
    }
    saveOrUpdateSampleMethod(params : SampleMethodUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateSampleMethod(params).pipe(
          map(response => response.body)
        );
    }
}

