'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { FindPartNumberRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findPartNumberRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RiMasterSaveUpdateDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riMasterSaveUpdateDeleteRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';

@Injectable({
  providedIn: 'root',
})
export class RiMasterRelationService {
  angularDataService: AngularDataService;

  constructor(angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
  }

  getSiPwAdmin(params: pwAdminRequestDTO) {
    return this.angularDataService.getSiPwAdmin(params)
      .pipe(map(response => response.body));
  }

  getRiSetup(params: BusinessUnitOnlyRequestDTO) {
    return this.angularDataService.getRiSetup(params)
      .pipe(map(response => response.body));
  }

  saveUpdateDeleteRiMasterRecord(params: RiMasterSaveUpdateDeleteRequestDTO) {
    return this.angularDataService.saveUpdateDeleteRiMasterRecord(params)
      .pipe(map(response => response.body));
  }

  getPartNumberList(params: FindPartNumberRequestDTO) {
    return this.angularDataService.getPartNumberList(params);
  }

  getSupplierName(params: SupplierNameRequestDTO) {
    return this.angularDataService.getSupplierName(params)
      .pipe(map(response => response.body));
  }

}