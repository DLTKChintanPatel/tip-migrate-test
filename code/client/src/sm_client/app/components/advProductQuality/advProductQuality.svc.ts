// LINT_TAG 7515CD23BF2D20440B1A574176704772E6ECBB9B8829D69C031629493D595EC0
'use strict';

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { AdvProductQualityRequestDTO } from "src/sm_client/app/common/dataservice/dto/advProductQualityRequestDTO.model";
import { ApqCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqCustomDataGetRequestDTO.model";
import { ApqCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqCustomDataSaveRequestDTO.model";
import { ApqProcessStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqProcessStatusRequestDTO.model";
import { ApqTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTypeRequestDTO.model";
import { ApqCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqCreateOrUpdateRequestDTO.model";
import { ApqReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqReverseRequestDTO.model";
import { ApqTaskPlanListRequestDTO } from "src/sm_client/app/common/dataservice/dto/apqTaskPlanListRequestDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { ReassignApqRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignApqRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { PortalRequestDTO } from "src/sm_client/app/common/dataservice/dto/portalRequestDTO.model";
import { Observable } from "rxjs";
import { ApqCreateOrUpdateResponseDTO } from "../../common/dataservice/dto/apqCreateOrUpdateResponseDTO.model";
import { PartNumberRequestDTO } from "../../common/dataservice/dto/partNumberRequestDTO.model";
@Injectable({
    providedIn: "root"
})
export class AdvProductQualityService {
    constructor ( private angularDataService: AngularDataService) {
    }

    getApqData ( params: AdvProductQualityRequestDTO ) {
        return this.angularDataService.getApqData( params ).pipe(map(result => result.body));
    }

    getApqAuxiliaryData ( params: BaseRequestDTO ) {
        return this.angularDataService.getApqAuxiliaryData( params ).pipe(map(result => result.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForApq(params: ApqCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForApq(params).pipe(map(result => result.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(map(result => result.body));
    }

    saveCustomElementDataForApq(params: ApqCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForApq(params).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(result => result.body));
    }

    getApqTypesToCreate() {
        let userData = this.angularDataService.getUser().getUserData();
        let params: BaseRequestDTO = {
            "businessUnit": userData.businessUnit
        };

        return this.angularDataService.getApqTypesToCreate(params).pipe(map(result => result.body));
    }

    processToNextStatus(params: ApqProcessStatusRequestDTO) {
        return this.angularDataService.processToNextAPQStatus(params).pipe(map(result => result.body));
    }

    getApqTypeListGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.APQ_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.TYPE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getApqTypeHist(params: ApqTypeRequestDTO) {
        return this.angularDataService.getApqTypeHist(params).pipe(map(result => result.body));
    }

    saveOrUpdateApqRecord(params: ApqCreateOrUpdateRequestDTO): Observable<ApqCreateOrUpdateResponseDTO> {
        return this.angularDataService.saveOrUpdateApqRecord(params).pipe(map(result => result.body));
    }

    reverseApqRecord(params: ApqReverseRequestDTO) {
        return this.angularDataService.reverseApqRecord(params).pipe(map(result => result.body));
    }

    getApqProcessReportTypeList( params: BaseRequestDTO ) {
        return this.angularDataService.getApqProcessReportList(params).pipe(map(result => result.body));
    }

    getApqTypeToRptTypeRelList( params: BaseRequestDTO ) {
        return this.angularDataService.getApqTypeToRptTypeRelList(params).pipe(map(result => result.body));
    }

    reassignApqRecord(params: ReassignApqRequestDTO) {
        return this.angularDataService.reassignApqRecord(params).pipe(map(result => result.body));
    }

    getApqTaskPlanList ( request: ApqTaskPlanListRequestDTO ) {
        return this.angularDataService.getApqTaskPlanList( request ).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    validateDocumentReassignmentUser(request: PortalRequestDTO) {
        return this.angularDataService.validateDocumentReassignmentUser(request);
    }

    validatePO(params: PartNumberRequestDTO) {
            return this.angularDataService.validatePO(params).pipe(map(result => result.body));
        }
}
