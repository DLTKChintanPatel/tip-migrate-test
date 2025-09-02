import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {SupplierNameRequestDTO} from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import {RiskAssessmentLevelListRequestDTO} from "src/sm_client/app/common/dataservice/dto/riskAssessmentLevelListRequestDTO.model";
import {BaseRequestDTO} from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { Observable } from 'rxjs';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { ItemMasterResponseDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterResponseDTO.model';

@Injectable({
    providedIn: 'root',
})

export class CmTrackingReportService {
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

    getCmChangeInfoForReport(param: BaseRequestDTO) {
        return this.angularDataService.getCmChangeInfoForReport(param).pipe(
            map(response => response.body)
        );
    }
    
    getItemMaster(params: ItemMasterRequestDTO): Observable<ItemMasterResponseDTO> {
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }
}