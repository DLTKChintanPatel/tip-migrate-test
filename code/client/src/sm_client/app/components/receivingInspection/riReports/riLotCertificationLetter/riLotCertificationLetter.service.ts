// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { RiRecordRequestDTO } from '../../../../common/dataservice/dto/riRecordRequestDTO.model';


@Injectable({
  providedIn: 'root',
})

export class RiLotCertificationLetterService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }
  getRiRecord(params: RiRecordRequestDTO) {
    return this.angularDataService.getRiRecord(params).pipe(
      map(response => response.body)
    );
  }

}
