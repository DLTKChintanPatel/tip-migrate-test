// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { map } from 'rxjs/operators';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class DocumentViewerService {

  constructor(private angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getDmPwAdmin(params: pwAdminRequestDTO) {
    return this.angularDataService.getDmPwAdmin(params).pipe(map(result => result.body));
  }
}
