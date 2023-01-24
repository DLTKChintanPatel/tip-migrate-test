import { map } from 'rxjs/operators';
import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import {SupplierNameRequestDTO} from "../../../../common/dataservice/dto/supplierNameRequestDTO.model";
import {RiskAssessmentLevelListRequestDTO} from "../../../../common/dataservice/dto/riskAssessmentLevelListRequestDTO.model";
import {BaseRequestDTO} from "../../../../common/dataservice/dto/baseRequestDTO.model";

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
}