// LINT_TAG 2C68FDE0621E29228867705885432AB321CFD22C873F29906193449A5839088B
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { DefectCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/DefectCodeUpdateRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DefectCodeService {
    angularDataService: AngularDataService;

    constructor ( angularDataService: AngularDataService ) {
        this.angularDataService = angularDataService;
    }

    saveUpdateDefectCode(params: DefectCodeUpdateRequestDTO) {
      return this.angularDataService.saveUpdateDefectCode(params).pipe(
        map(response => response.body)
      );
    }
}
