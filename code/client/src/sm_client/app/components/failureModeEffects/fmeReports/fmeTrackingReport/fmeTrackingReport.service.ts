// LINT_TAG 2B9F502D916A3E358FC1366E0AE244A5579667D7305ED9C55FEBF4AF9315216E
'use strict';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { ItemMasterResponseDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterResponseDTO.model';
import { RiskAssessmentLevelListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/riskAssessmentLevelListRequestDTO.model';
import { SupplierNameRequestDTO } from 'src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model';

@Injectable({
  providedIn: 'root',
})

export class FmeTrackingReportService {
  
  constructor(private angularDataService: AngularDataService) {}

  getSupplierName(param: SupplierNameRequestDTO) {
    return this.angularDataService.getSupplierName(param).pipe(
      map(response => response.body)
    );
  }

  getRiskAssessmentLevelList(param: RiskAssessmentLevelListRequestDTO) {
    return this.angularDataService.getRiskAssessmentLevelListByQuery(param).pipe(
      map(response => response.body)
    );
  }
    
  getItemMaster(params: ItemMasterRequestDTO): Observable<ItemMasterResponseDTO> {
      return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
  }
}
