// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { CauseCodeUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/causeCodeUpdateRequestDTO.model';
import { InterfaceProfileRequestDTO } from 'src/sm_client/app/common/dataservice/dto/interfaceProfileRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class CauseCodeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveUpdateCauseCode(params: CauseCodeUpdateRequestDTO) {
    return this.angularDataService.saveUpdateCauseCode(params)
        .pipe(map(response => response.body));
  }

  getInterFaceProfile(params: InterfaceProfileRequestDTO) {
    return this.angularDataService.getInterFaceProfile(params)
        .pipe(map(response => response.body));
  }
}
