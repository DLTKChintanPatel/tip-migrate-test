// LINT_TAG 7515CD23BF2D20440B1A574176704772E6ECBB9B8829D69C031629493D595EC0

import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { CorrectiveActionRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionRequestDTO.model";
import { CaReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/caReverseRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { CaReportTypeRelRequestDTO } from "src/sm_client/app/common/dataservice/dto/caReportTypeRelRequestDTO.model";
import { CaSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/caSubscriptionListRequestDTO.model";
import { CaSubscriptionDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/caSubscriptionDeleteRequestDTO.model";
import { CaSubscriptionSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/caSubscriptionSaveRequestDTO.model";
import { CaSubscriptionUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/caSubscriptionUpdateRequestDTO.model";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { CaCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/caCustomDataSaveRequestDTO.model";
import { CaProcessRequestDTO } from "src/sm_client/app/common/dataservice/dto/caProcessRequestDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { CaCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/caCustomDataGetRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { ReassignCaRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignCaRequestDTO.model";
import { PortalRequestDTO } from "src/sm_client/app/common/dataservice/dto/portalRequestDTO.model";
import { VendorContactInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/vendorContactInfoRequestDTO.model";
import { Correct } from "src/sm_client/app/common/dataservice/domain/correct.model";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { Observable } from "rxjs";
import { PopupSetupResponseDTO } from "src/sm_client/app/common/dataservice/dto/popupSetupResponseDTO.model";

@Injectable({
    providedIn: "root"
})

export class CorrectiveActionService {

    constructor ( private angularDataService: AngularDataService ) {
    }

    getCaRecord ( params: CorrectiveActionRequestDTO ) {
        return this.angularDataService.getCaRecord( params, false ).pipe(map(result => {
            if(result.body.caResults) {
                result.body.caResults = this.updateCaRevisedPropertiesToFalse(result.body.caResults);

            }

            return result.body;
        }));
    }

    reverseCa(params: CaReverseRequestDTO) {
        return this.angularDataService.reverseCa(params).pipe(map(result => result.body));
    }

    processCa(params: CaProcessRequestDTO) {
        return this.angularDataService.processCa(params).pipe(map(result => {
            if(result.body.caRecord) {
                result.body.caRecord = this.updateCaRevisedPropertiesToFalse(result.body.caRecord);

            }

            return result.body;
        }));
    }

    unlockCa(params: RecordLockingRequestDTO, cleanUp: boolean, hideLoadPanel: boolean) {
        return this.angularDataService.unlockCa(params, cleanUp, hideLoadPanel).pipe(map(result => result.body));
    }

    lockCa(params: RecordLockingRequestDTO) {
        return this.angularDataService.lockCa(params).pipe(map(result => result.body));
    }

    updateRecordLockWithNewSession(request: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(request).pipe(map(result => result.body));
    }

    recordLockStatus(request: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(request).pipe(map(result => result.body));
    }

    getAllCustomElements(request: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(request).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForCa(request: CaCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForCa(request).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(request: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(request).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemoText(request).pipe(map(result => result.body));
    }

    getCaTypeList () {
        let userData = this.angularDataService.getUser().getUserData();
        let params: BaseRequestDTO = {
            "businessUnit": userData.businessUnit
        };
        return this.angularDataService.getCaTypeList(params).pipe(map(result => result.body));
    }

    getCaPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getCaPwAdmin( params ).pipe(map(result => result.body));
    }

    getCaProcessReportList( params: BaseRequestDTO ) {
        return this.angularDataService.getCaProcessReportList(params).pipe(map(result => result.body));
    }

    getCaTypeReportTypeRelList( params: CaReportTypeRelRequestDTO ) {
        return this.angularDataService.getCaTypeReportTypeRelList(params).pipe(map(result => result.body));
    }

    getCaSubscriptionList ( params: CaSubscriptionListRequestDTO ) {
        return this.angularDataService.getCaSubscriptionList(params).pipe(map(result => result.body));
    }

    deleteCaSubscriptionRelation ( params: CaSubscriptionDeleteRequestDTO ) {
        return this.angularDataService.deleteCaSubscriptionRelation( params ).pipe(map(result => result.body));
    }

    updateCaSubscriptionRelation ( params: CaSubscriptionUpdateRequestDTO ) {
        return this.angularDataService.updateCaSubscriptionRelation( params ).pipe(map(result => result.body));
    }

    saveCaSubscriptionRelation ( params: CaSubscriptionSaveRequestDTO ) {
        return this.angularDataService.saveCaSubscriptionRelation( params ).pipe(map(result => result.body));
    }

    getSubscriptionIdentifierList(params) {
        return this.angularDataService.getSubscriptionIdentsForCodeMaintenance(params).pipe(map(result => result.body));
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO) {
        return this.angularDataService.getLoginIdList(params).pipe(map(result => result.body));
    }

    saveCustomElementDataForCa(request: CaCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForCa(request).pipe(map(result => result.body));
    }

    reassignCa(request: ReassignCaRequestDTO) {
        return this.angularDataService.reassignCa(request).pipe(map(result => result.body));
    }

    validateDocumentReassignmentUser(request: PortalRequestDTO) {
        return this.angularDataService.validateDocumentReassignmentUser(request);
    }

    getVendorContactInfoForMassEmail(request: VendorContactInfoRequestDTO) {
        return this.angularDataService.getVendorContactInfo(request).pipe(map(result => result.body));
    }

    getCaTypeListGridColumns ( lang ) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CA_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.CA_TYPE_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'typeStyle',
                "caption":   lang.TYPE_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'caTypeClass',
                "caption":   lang.TYPE_CLASSIFICATION
            }
        ];
        return columns;
    }

    getCaSubscriptionGridColumns ( lang: any, subscriptionIdentList = [] ) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   lang.LOGIN_ID,
                "cellTemplate": 'loginViewTemplate',
                "editCellTemplate": 'loginEditTemplate'
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang.SUBSCRIPTION_IDENTIFIER,
                "lookup": {
                    dataSource: subscriptionIdentList,
                    valueExpr: 'subscriptionIdent',
                    displayExpr: 'subscriptionIdent'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang.FIRST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang.LAST_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptNum',
                "caption":      lang.DEPARTMENT_NUMBER,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptName',
                "caption":      lang.DEPARTMENT_NAME,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang.PHONE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang.PHONE_EXTENSION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang.EMAIL,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang.TITLE_OCCUPATION,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'dateModified',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED,
                "allowEditing": false,
                "cssClass":     'readonly',
                // "customizeText": e => e.value ? this.dateToFrmtDate(e.value) : ''
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang.REVISED_BY,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    updateCaRevisedPropertiesToFalse(caRecord: Correct): Correct {
        caRecord.isFollowupTextRevised = 'F';
        caRecord.isFollowupAttachmentRevised = 'F';
        caRecord.isEffectTextRevised = 'F';
        caRecord.isEffectAttachmentRevised = 'F';
        caRecord.isApprovalTextRevised = 'F';
        caRecord.isApprovalAttachmentRevised = 'F';

        return caRecord;
    }

    getPopupCodeSetupData(params: BaseDTO): Observable<PopupSetupResponseDTO> {
        return this.angularDataService.getPopupCodeSetupData(params).pipe(map(response => response.body));
    }

}
