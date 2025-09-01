'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ApprRejectUpdateRequestDTO } from  'src/sm_client/app/common/dataservice/dto/apprRejectUpdateRequestDTO.model';

@Injectable({
    providedIn: 'root',
  })

export class ApprRejectFormViewService {

  angularDataService: AngularDataService;

      constructor(angularDataService: AngularDataService) {
          this.angularDataService = angularDataService;
      }

      saveUpdateApprReject(params: ApprRejectUpdateRequestDTO) {
        return this.angularDataService.updateSaveApprReject(params).pipe(
            map(response => response.body)
        )
    } 
}
