// LINT_TAG 9B80E1DC653E67C29554753BFC8DAA21BF0B98F286F5AFE8ABA4DDA8755851E7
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
