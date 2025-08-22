// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RiPriorityDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riPriorityDeleteRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class RiPriorityByPoLineNumberService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteRiPriority(params: RiPriorityDeleteRequestDTO) {
    return this.angularDataService.deleteRiPriority(params).pipe(
      map(response => response.body)
    );
  }

}
