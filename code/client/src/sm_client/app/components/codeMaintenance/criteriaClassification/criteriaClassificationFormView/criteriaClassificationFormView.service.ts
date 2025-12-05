'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ClassCodeUpdateRequestDTO } from  'src/sm_client/app/common/dataservice/dto/classCodeUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })
export class CriteriaClassificationFormViewService {

      angularDataService: AngularDataService;

      constructor(angularDataService: AngularDataService) {
          this.angularDataService = angularDataService;
      }

      updateSaveClassCode(params: ClassCodeUpdateRequestDTO) {
        return this.angularDataService.updateSaveClassCode(params).pipe(
            map(response => response.body)
        )
    } 
}
