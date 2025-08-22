import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GSubscriptionIdent } from "src/sm_client/app/common/dataservice/domain/gSubscriptionIdent.model";
import { BusinessUnitOnlyRequestDTO } from "src/sm_client/app/common/dataservice/dto/businessUnitOnlyRequestDTO.model";
import { ChCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataGetRequestDTO.model";
import { ChCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCustomDataSaveRequestDTO.model";
import { ChProductComplaintListDTO } from "src/sm_client/app/common/dataservice/dto/chProductComplaintListDTO.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { ChReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/chReverseRequestDTO.model";
import { ChSerialProductDTO } from "src/sm_client/app/common/dataservice/dto/chSerialProductDTO.model";
import { ChSubscriptionDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/chSubscriptionDeleteRequestDTO.model";
import { ChSubscriptionListRequestDTO } from "src/sm_client/app/common/dataservice/dto/chSubscriptionListRequestDTO.model";
import { ChSubscriptionSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/chSubscriptionSaveRequestDTO.model";
import { ChSubscriptionUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/chSubscriptionUpdateRequestDTO.model";
import { ChTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/chTypeRequestDTO.model";
import { ComplaintCleanupRequestDTO } from "src/sm_client/app/common/dataservice/dto/complaintCleanupRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { FindFormLoginIdRequestDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { pwAdminRequestDTO } from "src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model";
import { ReassignChRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignChRequestDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { SubscriptionIdentifierListRequestDTO } from "src/sm_client/app/common/dataservice/dto/subscriptionIdentifierListRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { dateToFrmtDate } from "../../utils/dateUtils";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { Observable } from "rxjs";
import { ComplaintHandlingDTO } from "src/sm_client/app/common/dataservice/dto/complaintHandlingDTO.model";
import { ChListResponseDTO } from "src/sm_client/app/common/dataservice/dto/chListResponseDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { ChTypeReportListsResponseDTO } from "src/sm_client/app/common/dataservice/dto/chTypeReportListsResponseDTO.model";

@Injectable({
    providedIn: "root"
})
export class ComplaintHandlingService {
    constructor(private angularDataService: AngularDataService) {   
    }

    getChTypeList ( ) {
        let userData = this.angularDataService.getUser().getUserData();
        let request: ChTypeRequestDTO = {
            "businessUnit": userData.businessUnit,
        }
        return this.angularDataService.getChTypeList( request ).pipe(map(response => response.body));
    }

    reverseCh ( params: ChReverseRequestDTO ) {
        return this.angularDataService.reverseCh( params ).pipe(map( response => response.body));
    }

    getChSubscriptionList ( params: ChSubscriptionListRequestDTO ) {
        return this.angularDataService.getChSubscriptionList( params ).pipe(map( response => response.body ));
    }

    updateChSubscriptionRelation ( params: ChSubscriptionUpdateRequestDTO ) {
        return this.angularDataService.updateChSubscriptionRelation( params ).pipe(map( response => response.body ));
    }

    saveChSubscriptionRelation ( params: ChSubscriptionSaveRequestDTO ) {
        return this.angularDataService.saveChSubscriptionRelation( params ).pipe(map( response => response.body ));
    }

    deleteChSubscriptionRelation ( params: ChSubscriptionDeleteRequestDTO ) {
        return this.angularDataService.deleteChSubscriptionRelation( params ).pipe(map( response => response.body ));
    }

    getSubscriptionIdentifierList(params: SubscriptionIdentifierListRequestDTO) {
        return this.angularDataService.getSubscriptionIdentsForCodeMaintenance(params).pipe(map(response => response.body));
    }

    getLoginIdList(params: FindFormLoginIdRequestDTO) {
        return this.angularDataService.getLoginIdList(params).pipe(map(response => response.body));
    }

    getChPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getChPwAdmin(params).pipe(map(response => response.body));
    }

    getCaPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getCaPwAdmin(params).pipe(map(response => response.body));
    }

    getNcPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getNcPwAdmin(params).pipe(map(response => response.body));
    }

    unlockCh(params: ChRecordGetRequestDTO, cleanup: boolean) {
        return this.angularDataService.unlockCh(params, cleanup).pipe(map(response => response.body));
    }

    complaintHandlingLock(params: ChRecordGetRequestDTO) {
        return this.angularDataService.complaintHandlingLock(params).pipe(map(response => response.body));
    }

    recordLockStatus(params: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(params).pipe(map(response => response.body));
    }

    updateRecordLockWithNewSession(params: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(params).pipe(map(response => response.body));
    }

    saveAndCleanupCh(params: ComplaintCleanupRequestDTO, cleanup: boolean) {
        return this.angularDataService.saveAndCleanupCh(params, cleanup).pipe(map(response => response.body));
    }

    getChTypeReportLists(params: BusinessUnitOnlyRequestDTO): Observable<ChTypeReportListsResponseDTO> {
        return this.angularDataService.getChTypeReportLists(params).pipe(map(response => response.body));
    }

    getChRecord(params: ChRecordGetRequestDTO): Observable<ComplaintHandlingDTO> {
        return this.angularDataService.getChRecord(params).pipe(map(response => response.body));
    }

    reassignCh(params: ReassignChRequestDTO) {
        return this.angularDataService.reassignCh(params).pipe(map(response => response.body));
    }

    saveChProductComplaint(params: ChProductComplaintListDTO) {
        return this.angularDataService.saveChProductComplaint(params).pipe(map(response => response.body));
    }

    getAllocatedBasedOnLetterForEvaluation(params: ChSerialProductDTO) {
        return this.angularDataService.getAllocatedBasedOnLetterForEvaluation(params).pipe(map(response => response.body));
    }

    getAllCustomElements(request: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(request).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation ( params: EnableCustomDataCaptureRequestDTO ) {
        return this.angularDataService.updateRecordsToElementsRelation( params ).pipe(map(response => response.body));
    }

    getSavedCustomElementDataForCh ( request: ChCustomDataGetRequestDTO ) {
        return this.angularDataService.getSavedCustomElementDataForCh( request ).pipe(map(response => response.body));
    }

    saveCustomElementDataForCh ( request: ChCustomDataSaveRequestDTO ) {
        return this.angularDataService.saveCustomElementDataForCh( request ).pipe(map(response => response.body));
    }

    getMemoText(request: MemoRequestDTO) {
        return this.angularDataService.getMemoText(request).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(map(response => response.body));
    }
    
    queryChList(params: QueryRequestDTO): Observable<ChListResponseDTO> {
        return this.angularDataService.queryChList(params).pipe(map(response => response.body));
    }

    getChTypeListGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'chType',
                "caption":   lang["CH_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang["CH_TYPE_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            }
        ];
        return columns;
    }

    getChSubscriptionGridColumns ( lang: Map<string, string>, subscriptionIdentifiers: GSubscriptionIdent[]): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":        'center',
                "dataField":        'loginId',
                "caption":          lang["LOGIN_ID"],
                "cellTemplate":     "chSubscriptionLoginIdViewTemplate",
                "editCellTemplate": 'chSubscriptionLoginIdEditTemplate',
                "width": "213px"
            },
            {
                "alignment": 'center',
                "dataField": 'subscriptionIdent',
                "caption":   lang["SUBSCRIPTION_IDENTIFIE"],
                "lookup":    {
                    "dataSource":  subscriptionIdentifiers,
                    "valueExpr":   "subscriptionIdent",
                    "displayExpr": "subscriptionIdent"
                },  
            },
            {
                "alignment":    'center',
                "dataField":    'firstName',
                "caption":      lang["FIRST_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'lastName',
                "caption":      lang["LAST_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptNum',
                "caption":      lang["DEPARTMENT_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'deptName',
                "caption":      lang["DEPARTMENT_NAME"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phone',
                "caption":      lang["PHONE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'phoneExtension',
                "caption":      lang["PHONE_EXTENSION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'email',
                "caption":      lang["EMAIL"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'personnelTitle',
                "caption":      lang["TITLE_OCCUPATION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":     'center',
                "dataField":     'dateModified',
                "caption":       lang["DATE_REVISED"],
                "allowEditing":  false,
                "cssClass":      'readonly',
                "customizeText": e => e.value ? dateToFrmtDate(e.value) : ''
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "caption":      lang["REVISED_BY"],
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
    }

    getKeyDataGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'serialNum',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"]
            }
        ];
        return columns;
    }
} 