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
