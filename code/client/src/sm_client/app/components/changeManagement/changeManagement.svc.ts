import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { ChangeManagementRequestDTO } from "src/sm_client/app/common/dataservice/dto/changeManagementRequestDTO.model";
import { CmCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmCreateOrUpdateRequestDTO.model";
import { CmProcessStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmProcessStatusRequestDTO.model";
import { CmReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/cmReverseRequestDTO.model";
import { CustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/customDataSaveRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { GenericCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/genericCustomDataGetRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { PortalRequestDTO } from "src/sm_client/app/common/dataservice/dto/portalRequestDTO.model";
import { ReassignCmRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignCmRequestDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { Observable } from "rxjs";
import { RecordLockStatusDTO } from "../../common/dataservice/dto/recordLockStatusDTO.model";
import { CmCreateOrUpdateResponseDTO } from "../../common/dataservice/dto/cmCreateOrUpdateResponseDTO.model";
import { CmProcessToNextStatusRequestDTO } from "../../common/dataservice/dto/CmProcessToNextStatusRequestDTO.model";
import { ApprovalGroupRequestDTO } from "../../common/dataservice/dto/approvalGroupRequestDTO.model";
import { PartNumberRequestDTO } from "../../common/dataservice/dto/partNumberRequestDTO.model";
import { PartNumberResponseDTO } from "../../common/dataservice/dto/partNumberResponseDTO.model";

@Injectable({
    providedIn: "root"
})
export class ChangeManagementService {
    constructor ( private angularDataService: AngularDataService ) {

    }

    getCmTypeListGridColumns(lang: Map<string, string> ) : TipGridColumn[] {
        let columns: TipGridColumn[]  = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang["CM_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang["TYPE_DESC"]
            },
            {
                "alignment": 'center',
                "dataField": 'cmStyleLabel',
                "caption":   lang["CM_STYLE"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    getCmTypesToCreate(businessUnit: string) {
        let params: BaseRequestDTO = {
            "businessUnit": businessUnit
        };

        return this.angularDataService.getCmTypesToCreate(params).pipe(map(result => result.body));
    }

    getCmData ( params: ChangeManagementRequestDTO ) {
        return this.angularDataService.getCmData( params ).pipe(map(result => result.body));
    }

    getCmAuxiliaryData ( params: BaseRequestDTO ) {
        return this.angularDataService.getCmAuxiliaryData( params ).pipe(map(result => result.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(result => result.body));
    }

    getSavedCustomElementData(params: GenericCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementData(params).pipe(map(result => result.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(map(result => result.body));
    }

    saveCustomElementDataForCm(params: CustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForCm(params).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(result => result.body));
    }

    reassignCmRecord(params: ReassignCmRequestDTO) {
        return this.angularDataService.reassignCmRecord(params).pipe(map(result => result.body));
    }

    deleteCm(params: ReassignCmRequestDTO) {
        return this.angularDataService.deleteCm(params).pipe(map(result => result.body));
    }

    saveOrUpdateCmRecord(params: CmCreateOrUpdateRequestDTO): Observable<CmCreateOrUpdateResponseDTO> {
        return this.angularDataService.saveOrUpdateCmRecord(params).pipe(map(result => result.body));
    }

    processToNextStatus(params: CmProcessStatusRequestDTO) {
        return this.angularDataService.processToNextCMStatus(params).pipe(map(result => result.body));
    }

    getCmProcessReportList(params: BaseRequestDTO) {
        return this.angularDataService.getCmProcessReportList(params).pipe(map(result => result.body));
    }

    getCmTypeToRptTypeRelList(params: BaseRequestDTO) {
        return this.angularDataService.getCmTypeToRptTypeRelList(params).pipe(map(result => result.body));
    }

    reverseCmRecord(params: CmReverseRequestDTO) {
        return this.angularDataService.reverseCmRecord(params).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    validateDocumentReassignmentUser(request: PortalRequestDTO) {
        return this.angularDataService.validateDocumentReassignmentUser(request);
    }
s
    recordLockStatus(request: RecordLockingRequestDTO): Observable<RecordLockStatusDTO> {
        return this.angularDataService.recordLockStatus(request).pipe(map(result => result.body));
    }

    updateRecordLockWithNewSession(request: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(request).pipe(map(result => result.body));
    }

    getNextStatusAssignTo(request: CmProcessToNextStatusRequestDTO) {
        return this.angularDataService.getNextStatusAssignToCm(request).pipe(map(response => response.body));
    }

    checkApprForceLoginId(request: ApprovalGroupRequestDTO) {
        return this.angularDataService.checkApprForceLoginId(request).pipe(map(response => response.body));
    }

    validatePO(params: PartNumberRequestDTO) : Observable<PartNumberResponseDTO> {

        return this.angularDataService.validatePO(params).pipe(
            map(res => res.body)
        );
    }

    getLoginIdGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "dataType":  'string',
                "caption":   lang["APPROVAL_GROUP"],
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "dataType":  'string',
                "caption":   lang["LOGIN_ID"],
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "dataType":  'string',
                "caption":   lang["FIRST_NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "dataType":  'string',
                "caption":   lang["LAST_NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang["BUSINESS_UNIT"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'string',
                "caption":   lang["DATE_MODIFIED"],
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "dataType":  'string',
                "caption":   lang["WHO_MODIFIED"],
            }

        ];
        return columns;
    }

}

