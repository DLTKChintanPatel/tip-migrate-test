// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { SaveOrUpdateDmTaskCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/saveOrUpdateDmTaskCodeReqeustDTO.model';

@Injectable({
  providedIn: 'root',
})

export class MdTaskCodeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  updateSaveMdTaskCode(params: SaveOrUpdateDmTaskCodeRequestDTO) {
    return this.angularDataService.updateMDTaskCode(params).pipe(
      map(response => response.body)
    )
  }

}
