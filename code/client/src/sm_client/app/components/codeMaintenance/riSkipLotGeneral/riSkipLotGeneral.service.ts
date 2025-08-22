// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { RiSkipLotTmplUpdateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riSkipLotTmplUpdateRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})

export class RiSkipLotGeneralService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  updateSaveRiSkipLotTmpl(params: RiSkipLotTmplUpdateRequestDTO) {
    return this.angularDataService.updateSaveRiSkipLotTmpl(params).pipe(
      map(response => response.body)
    );
}

}
