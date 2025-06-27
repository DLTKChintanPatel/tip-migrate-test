import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "../../common/dataservice/dto/baseRequestDTO.model";
import { CustomElementGetRequestDTO } from "../../common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";
import { PortalRequestDTO } from "../../common/dataservice/dto/portalRequestDTO.model";
import { ReassignRskRequestDTO } from "../../common/dataservice/dto/reassignRskRequestDTO.model";
import { RecordLockingRequestDTO } from "../../common/dataservice/dto/recordLockingRequestDTO.model";
import { RiskManagementRequestDTO } from "../../common/dataservice/dto/riskManagementRequestDTO.model";
import { RskCreateOrUpdateRequestDTO } from "../../common/dataservice/dto/rskCreateOrUpdateRequestDTO.model";
import { RskCustomDataGetRequestDTO } from "../../common/dataservice/dto/rskCustomDataGetRequestDTO.model";
import { RskCustomDataSaveRequestDTO } from "../../common/dataservice/dto/rskCustomDataSaveRequestDTO.model";
import { RskDeleteRequestDTO } from "../../common/dataservice/dto/rskDeleteRequestDTO.model";
import { RskProcessStatusRequestDTO } from "../../common/dataservice/dto/rskProcessStatusRequestDTO.model";
import { RskReverseRequestDTO } from "../../common/dataservice/dto/rskReverseRequestDTO.model";
import { RskTaskPlanListRequestDTO } from "../../common/dataservice/dto/rskTaskPlanListRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "../../common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { TipGridColumn } from "../tipBasicComponents/grid/grid.types";
import { Observable } from "rxjs";
import { HttpResponse } from "@angular/common/http";
import { RecordLockingResponseDTO } from "../../common/dataservice/dto/recordLockingResponseDTO.model";
import { ItemMasterRequestDTO } from "../../common/dataservice/dto/itemMasterRequestDTO.model";
import { ItemMasterResponseDTO } from "../../common/dataservice/dto/itemMasterResponseDTO.model";

@Injectable({
    providedIn: "root"
})
export class RiskManagementService {
    constructor ( private angularDataService: AngularDataService ) {
        
    }
    getRskData ( params: RiskManagementRequestDTO ) {
        return this.angularDataService.getRskData( params ).pipe(map(result => result.body));
    }

    getRskAuxiliaryData ( params: BaseRequestDTO ) {
        return this.angularDataService.getRskAuxiliaryData( params ).pipe(map(result => result.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForRsk(params: RskCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForRsk(params).pipe(map(result => result.body));
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(map(result => result.body));
    }

    saveCustomElementDataForRsk(params: RskCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForRsk(params).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(result => result.body));
    }

    getRskTypesToCreate() {
        let userData: any = this.angularDataService.getUser().getUserData();
        let params: BaseRequestDTO = {
            "businessUnit": userData.businessUnit
        };

        return this.angularDataService.getRskTypesToCreate(params).pipe(map(result => result.body));
    }

    processToNextStatus(params: RskProcessStatusRequestDTO) {
        return this.angularDataService.processToNextRSKStatus(params).pipe(map(result => result.body));
    }

    updateRecordLockWithNewSession(request: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(request).pipe(map(result => result.body));
    }

    getRskTypeListGridColumns(lang: Map<string, string>) : TipGridColumn[] {
        let columns: TipGridColumn[]  = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang['RSK_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang['TYPE_DESC']
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang['BUSINESS_UNIT']
            }
        ];
        return columns;
    }
    
    saveOrUpdateRskRecord(params: RskCreateOrUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateRskRecord(params).pipe(map(result => result.body));
    }

    reverseRskRecord(params: RskReverseRequestDTO) {
        return this.angularDataService.reverseRskRecord(params).pipe(map(result => result.body));
    }

    getRskProcessReportTypeList( params: BaseRequestDTO ) {
        return this.angularDataService.getRskProcessReportList(params).pipe(map(result => result.body));
    }

    getRskTypeToRptTypeRelList( params ) {
        return this.angularDataService.getRskTypeToRptTypeRelList(params).pipe(map(result => result.body));
    }

    reassignRskRecord(params: ReassignRskRequestDTO) {
        return this.angularDataService.reassignRskRecord(params).pipe(map(result => result.body));
    }

    getRskTaskPlanList ( request: RskTaskPlanListRequestDTO ) {
        return this.angularDataService.getRskTaskPlanList( request ).pipe(map(result => result.body));
    }

    deleteRsk( params: RskDeleteRequestDTO) {
        return this.angularDataService.deleteRsk( params ).pipe(map(result => result.body));
    }
    
    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    validateDocumentReassignmentUser(request: PortalRequestDTO) {
        return this.angularDataService.validateDocumentReassignmentUser(request);
    }

    getItemMaster(params: ItemMasterRequestDTO): Observable<ItemMasterResponseDTO> {
        return this.angularDataService.getItemMaster(params).pipe(map(result => result.body));
    }

    unLockRecord( params, cleanup ) {
        return (this.angularDataService.unLockRecord( params, cleanup) as Observable<HttpResponse<RecordLockingResponseDTO>>).pipe(map(result => result.body));
    }
}