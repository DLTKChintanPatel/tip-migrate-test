// LINT_TAG 76873D6F16569462E56C00551834ECD0B15D539B2093911124DFFB9A45461C47
'use strict';

import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { NcTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeRequestDTO.model";
import { NcReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncReverseRequestDTO.model";
import { NcSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSubscriptionListRequestDTO.model";
import { NcSubscriptionUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSubscriptionUpdateRequestDTO.model";
import { NcSubscriptionSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSubscriptionSaveRequestDTO.model";
import { NcSubscriptionDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncSubscriptionDeleteRequestDTO.model";
import { NonconformanceGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { NcKeyDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncKeyDataGetRequestDTO.model";
import { NcKeyDataUpdateListRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncKeyDataUpdateListRequestDTO.model";
import { SubscriptionIdentifierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { CaCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/caCreateOrUpdateRequestDTO.model";
import { CorrectiveActionRequestDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionRequestDTO.model";
import { CalineDListDTO } from "src/sm_client/app/common/dataservice/dto/calineDListDTO.model";
import { SaveLabelDataRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveLabelDataRequestDTO.model";
import { VendorContactInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/vendorContactInfoRequestDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { NcCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataGetRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { ReassignNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignNcRequestDTO.model";
import { NonconformSplitTraceRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformSplitTraceRequestDTO.model";
import { NonconformSplitLetterRequestDTO } from "src/sm_client/app/common/dataservice/dto/nonconformSplitLetterRequestDTO.model";
import { NcCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCustomDataSaveRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { NclineListDTO } from "src/sm_client/app/common/dataservice/dto/nclineListDTO.model";
import { NcCreateAndUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCreateAndUpdateRequestDTO.model";
import { BaseNonconformanceDTO } from "src/sm_client/app/common/dataservice/dto/baseNonconformanceDTO.model";
import { PurchasingDetailRequestDTO } from "src/sm_client/app/common/dataservice/dto/purchasingDetailRequestDTO.model";
import { NcCostPopupRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncCostPopupRequestDTO.model";
import { GetUpperLevelForUpdateFromNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/getUpperLevelForUpdateFromNcRequestDTO.model";
import { UpdateTraceableConfigurationFromNcRequestDTO } from "src/sm_client/app/common/dataservice/dto/updateTraceableConfigurationFromNcRequestDTO.model";
import { NcBaseDTO } from "src/sm_client/app/common/dataservice/dto/ncBaseDTO.model";
import { NCTypeTaskPLanTemplateRequestDTO } from "src/sm_client/app/common/dataservice/dto/nCTypeTaskPLanTemplateRequestDTO.model";
import { PortalRequestDTO } from "src/sm_client/app/common/dataservice/dto/portalRequestDTO.model";
import { NcTypeSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/ncTypeSaveRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { BaseDTO } from "src/sm_client/app/common/dataservice/dto/baseDTO.model";
import { NcSerialCreateListDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialCreateListDTO.model";
import { Observable } from "rxjs";
import { NcSerialMasterListResponseDTO } from "src/sm_client/app/common/dataservice/dto/ncSerialMasterListResponseDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";

@Injectable({
    providedIn: "root"
})
export class NonconformanceService {
    constructor(private angularDataService: AngularDataService) {
    }

    getNcTypeList(modLinkFrom?: string, typeSrClass?: string) {
        let userData = this.angularDataService.getUser().getUserData();
        let request: NcTypeRequestDTO = {
            "businessUnit": userData.businessUnit,
            "modLinkFrom":  modLinkFrom ? modLinkFrom : "NC",
            "typeSrClass":  typeSrClass ? typeSrClass : "",
        };
        return this.angularDataService.getNcTypeList(request).pipe(map(result => result.body));
    }

    reverseNc (params: NcReverseRequestDTO) {
        return this.angularDataService.reverseNc(params).pipe(map(result => result.body));
    }

    getNcSubscriptionList (params: NcSubscriptionListRequestDTO) {
        return this.angularDataService.getNcSubscriptionList(params).pipe(map(result => result.body));
    }

    updateNcSubscriptionRelation (params: NcSubscriptionUpdateRequestDTO) {
        return this.angularDataService.updateNcSubscriptionRelation(params).pipe(map(result => result.body));
    }

    saveNcSubscriptionRelation (params: NcSubscriptionSaveRequestDTO) {
        return this.angularDataService.saveNcSubscriptionRelation(params).pipe(map(result => result.body));
    }

    deleteNcSubscriptionRelation (params: NcSubscriptionDeleteRequestDTO) {
        return this.angularDataService.deleteNcSubscriptionRelation(params).pipe(map(result => result.body));
    }

    getNcRecord(request: NonconformanceGetRequestDTO, hideLoadPanel: boolean = false) {
        return this.angularDataService.getNcRecord(request, hideLoadPanel).pipe(map(result => result.body));
    }

    getNcRecordList(request: NonconformanceGetRequestDTO) {
        return this.angularDataService.getNcRecordList(request).pipe(map(result => result.body));
    }

    getNcKeyData(params: NcKeyDataGetRequestDTO) {
        return this.angularDataService.getNcKeyData(params).pipe(map(result => result.body));
    }

    updateNcKeyData(params: NcKeyDataUpdateListRequestDTO) {
        return this.angularDataService.updateNcKeyData(params).pipe(map(result => result.body));
    }

    getSubscriptionIdentifierList(params: SubscriptionIdentifierListRequestDTO) {
        return this.angularDataService.getSubscriptionIdentsForCodeMaintenance(params).pipe(map(result => result.body));
    }

    getCaTypesListForSpc(params: BaseRequestDTO) {
        return this.angularDataService.getCaTypesListForSpc(params).pipe(map(result => result.body));
    }

    saveCaIdentification(params: CaCreateOrUpdateRequestDTO) {
        return this.angularDataService.saveCaIdentification(params).pipe(map(result => result.body));
    }

    getCaRecord(params: CorrectiveActionRequestDTO) {
        return this.angularDataService.getCaRecord(params).pipe(map(result => result.body));
    }

    saveCaDiscrepancy(request: CalineDListDTO) {
        return this.angularDataService.saveCaDiscrepancy(request).pipe(map(result => result.body));
    }

    saveNcDiscrepancy(request: NclineListDTO) {
        return this.angularDataService.saveNcDiscrepancy(request).pipe(map(result => result.body));
    }

    saveLabelData(request: SaveLabelDataRequestDTO) {
        return this.angularDataService.saveLabelData(request).pipe(map(result => result.body));
    }

    getVendorContactInfoForMassEmail(request: VendorContactInfoRequestDTO) {
        return this.angularDataService.getVendorContactInfo(request).pipe(map(result => result.body));
    }

    updateRecordLockWithNewSession(request: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(request).pipe(map(result => result.body));
    }

    getNcPwAdmin(request: pwAdminRequestDTO) {
        return this.angularDataService.getNcPwAdmin(request).pipe(map(result => result.body));
    }

    getCaPwAdmin(request: pwAdminRequestDTO) {
        return this.angularDataService.getCaPwAdmin(request).pipe(map(result => result.body));
    }

    getAllCustomElements(request: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(request).pipe(map(result => result.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemoText(request).pipe(map(result => result.body));
    }

    recordLockStatus(request: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(request).pipe(map(result => result.body));
    }

    nonconformanceLock(request: NonconformanceGetRequestDTO) {
        return this.angularDataService.nonconformanceLock(request).pipe(map(result => result.body));
    }

    getNcProcessReportTypeList(request: BaseRequestDTO) {
        return this.angularDataService.getNcProcessReportTypeList(request).pipe(map(result => result.body));
    }

    getNcTypeToNcProcessReportType(request: NcTypeRequestDTO) {
        return this.angularDataService.getNcTypeToNcProcessReportType(request).pipe(map(result => result.body));
    }

    reassignNc(request: ReassignNcRequestDTO) {
        return this.angularDataService.reassignNc(request).pipe(map(result => result.body));
    }

    unlockNc(request: NonconformanceGetRequestDTO, cleanUp: boolean) {
        return this.angularDataService.unlockNc(request, cleanUp).pipe(map(result => result.body));
    }

    splitNcTraceable(request: NonconformSplitTraceRequestDTO) {
        return this.angularDataService.splitNcTraceable(request).pipe(map(result => result.body));
    }

    splitNcLetter(request: NonconformSplitLetterRequestDTO) {
        return this.angularDataService.splitNcLetter(request).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForNc(request: NcCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    saveCustomElementDataForNc(request: NcCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(request: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(request).pipe(map(result => result.body));
    }

    saveNcIdentification(request: NcCreateAndUpdateRequestDTO) {
        return this.angularDataService.saveNcIdentification(request).pipe(map(result => result.body));
    }

    validateNcWorkFlow(request: BaseNonconformanceDTO) {
        return this.angularDataService.validateNcWorkFlow(request).pipe(map(result => result.body));
    }

    getPurchasingDetailForByReceiver(request: PurchasingDetailRequestDTO) {
        return this.angularDataService.getPurchasingDetailForByReceiver(request).pipe(map(result => result.body));
    }

    getNcPopup67Data(request: NcCostPopupRequestDTO) {
        return this.angularDataService.getNcPopup67Data(request).pipe(map(result => result.body));
    }

    getUpperLevelListForUpdateFromNc(request: GetUpperLevelForUpdateFromNcRequestDTO) {
        return this.angularDataService.getUpperLevelListForUpdateFromNc(request).pipe(map(result => result.body));
    }

    updateTraceableConfigurationFromNc(request: UpdateTraceableConfigurationFromNcRequestDTO) {
        return this.angularDataService.updateTraceableConfigurationFromNc(request).pipe(map(result => result.body));
    }

    getSnPwAdmin(request: pwAdminRequestDTO) {
        return this.angularDataService.getSnPwAdmin(request).pipe(map(result => result.body));
    }

    getTaskPlanTemplate(request: NcBaseDTO) {
        return this.angularDataService.getNcTaskPlanTemplate(request).pipe(map(result => result.body));
    }

    getNcTypeTaskPlanTemplates(request: NCTypeTaskPLanTemplateRequestDTO) {
        return this.angularDataService.getNcTypeTaskPlanTemplates(request).pipe(map(result => result.body));
    }

    validateDocumentReassignmentUser(request: PortalRequestDTO) {
        return this.angularDataService.validateDocumentReassignmentUser(request);
    }

    saveOrUpdateNcType(params: NcTypeSaveRequestDTO) {
        return this.angularDataService.saveOrUpdateNcType(params)
            .pipe(map(response => response.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    getNcSubscriptionGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'loginId',
                "caption":   lang.LOGIN_ID
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang.SUBSCRIPTION_IDENTIFIER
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
                "alignment":     'center',
                "dataField":     'dateModified',
                "dataType":      'date',
                "caption":       lang.DATE_REVISED,
                "allowEditing":  false,
                "cssClass":      'readonly'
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

    getKeyDataGridColumns ( lang ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang.HEAT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang.DATE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE
            }
        ];
        return columns;
    }

    getLetterDataGridColumns ( lang ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang.NC_LETTER
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   lang.QTY
            },
            {
                "alignment": 'center',
                "dataField": 'canumber',
                "caption":   lang.CA
            },
            {
                "alignment": 'center',
                "dataField": '',
                "caption":   lang.STATUS
            }
        ];
        return columns;
    }

    getForceReassignGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'approvalGroup',
                "caption":   lang["APPROVAL_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'loginid',
                "caption":   lang["LOGIN_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'firstName',
                "caption":   lang["FIRST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'lastName',
                "caption":   lang["LAST_NAME"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang["DATE_MODIFIED"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["WHO_MODIFIED"]
            }

        ];
        return columns;
    }

    getPopupCodeSetupData(params: BaseDTO) {
        return this.angularDataService.getPopupCodeSetupData(params).pipe(map(response => response.body));
    }

    getNcSerialDispListWithLetterLine(params: NcSerialCreateListDTO): Observable<NcSerialMasterListResponseDTO> {
        return this.angularDataService.getNcSerialDispListWithLetterLine(params).pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(result => result.body));
    }
}

export default NonconformanceService;