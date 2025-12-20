'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { GtIndustrialSecClassRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtIndustrialSecClassRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class IndustrialSecurityClassificationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  deleteIndustrialSecurityClassification(params: GtIndustrialSecClassRequestDTO) {
    return this.angularDataService.deleteIndustrialSecurityClassification(params)
      .pipe(map(response => response.body));
  }
}