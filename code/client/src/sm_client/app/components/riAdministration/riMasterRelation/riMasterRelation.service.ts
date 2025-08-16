'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { BusinessUnitOnlyRequestDTO } from '../../../common/dataservice/dto/businessUnitOnlyRequestDTO.model';
import { pwAdminRequestDTO } from '../../../common/dataservice/dto/pwAdminRequestDTO.model';
import { RiMasterSaveUpdateDeleteRequestDTO } from '../../../common/dataservice/dto/riMasterSaveUpdateDeleteRequestDTO.model';
import { SupplierNameRequestDTO } from '../../../common/dataservice/dto/supplierNameRequestDTO.model';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { ItemMasterRequestDTO } from '../../../common/dataservice/dto/itemMasterRequestDTO.model';
import { Observable } from 'rxjs';
import { ItemMasterResponseDTO } from '../../../common/dataservice/dto/itemMasterResponseDTO.model';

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

  getPartNumberInfo(params: ItemMasterRequestDTO): Observable<ItemMasterResponseDTO> {
    return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
  }

  getSupplierName(params: SupplierNameRequestDTO) {
    return this.angularDataService.getSupplierName(params)
      .pipe(map(response => response.body));
  }

}