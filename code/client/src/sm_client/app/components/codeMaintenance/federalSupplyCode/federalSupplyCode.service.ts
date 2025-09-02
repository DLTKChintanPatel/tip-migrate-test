'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtFedSupplyCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtFedSupplyCodeRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class FederalSupplyCodeService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteFederalSupplyCode(params: GtFedSupplyCodeRequestDTO) {
    return this.angularDataService.deleteFederalSupplyCode(params);
      .pipe(map(response => response.body));
  }
}