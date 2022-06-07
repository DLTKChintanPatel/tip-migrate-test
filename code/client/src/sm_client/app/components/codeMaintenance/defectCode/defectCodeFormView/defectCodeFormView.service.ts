// LINT_TAG EE9AFAB2AF213764A26829CD969BDD0255E5F27EBAECC70DA16B0B2346EC1A9D
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { DefectCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/DefectCodeUpdateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})
export class DefectCodeFormViewService {
    angularDataService: AngularDataService

    constructor (  angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateDefectCode(params: DefectCodeUpdateRequestDTO) {
      return this.angularDataService.saveUpdateDefectCode(params).pipe(
        map(response => response.body)
      );
    }
}
