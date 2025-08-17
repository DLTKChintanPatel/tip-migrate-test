'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { ExportLicenseGetRequestDTO } from '../../../common/dataservice/dto/exportLicenseGetRequestDTO.model';
import { ExportLicenseUpdateRequestDTO } from '../../../common/dataservice/dto/exportLicenseUpdateRequestDTO.model';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class ExportLicenseService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  saveUpdateExportLicenseData(params: ExportLicenseUpdateRequestDTO) {
    return this.angularDataService.saveUpdateExportLicenseData(params)
      .pipe(map(response => response.body));
  }
}