'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ExportLicenseQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/exportLicenseQueryRequestDTO.model';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class ExportLicenseQueryService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getExportLicenseQueryResult(params: ExportLicenseQueryRequestDTO) {
    return this.angularDataService.getExportLicenseQueryResult(params);
      .pipe(map(response => response.body));
  }
}
