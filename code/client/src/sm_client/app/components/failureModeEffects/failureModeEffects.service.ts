import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { map } from "rxjs/operators";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { FailureModeEffectsRequestDTO } from "src/sm_client/app/common/dataservice/dto/failureModeEffectsRequestDTO.model";
import { FmeCreateOrUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeCreateOrUpdateRequestDTO.model";
import { FmeCustomDataGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeCustomDataGetRequestDTO.model";
import { FmeCustomDataSaveRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeCustomDataSaveRequestDTO.model";
import { FmeDeleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeDeleteRequestDTO.model";
import { FmeProcessStatusRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeProcessStatusRequestDTO.model";
import { FmeReverseRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeReverseRequestDTO.model";
import { FmeTypeRequestDTO } from "src/sm_client/app/common/dataservice/dto/fmeTypeRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import { ReassignFmeRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignFmeRequestDTO.model";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { PortalRequestDTO } from "src/sm_client/app/common/dataservice/dto/portalRequestDTO.model";

@Injectable({
    providedIn: 'root'
})
export class FailureModeEffectsService {
    constructor(private angularDataService: AngularDataService){}

    getFmeData(params: FailureModeEffectsRequestDTO) {
        return this.angularDataService.getFmeData(params).pipe(
            map(res => res.body)
        );
    }

    getFmeAuxiliaryData(params: BaseRequestDTO) {
        return this.angularDataService.getFmeAuxiliaryData(params).pipe(
            map(res => res.body)
        );
    }

    getSavedCustomElementDataForFme(params: FmeCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForFme(params).pipe(
            map(res => res.body)
        );
    }

    getFmeTypesToCreate(params: BaseRequestDTO) {
        return this.angularDataService.getFmeTypesToCreate(params).pipe(
            map(res => res.body)
        );
    }

    processToNextStatus(params: FmeProcessStatusRequestDTO) {
        return this.angularDataService.processToNextFMEStatus(params).pipe(
            map(res => res.body)
        );
    }

    getFmeTypeHist(params: FmeTypeRequestDTO) {
        return this.angularDataService.getFmeTypeHist(params).pipe(
            map(res => res.body)
        );
    }

    saveOrUpdateFmeRecord(params: FmeCreateOrUpdateRequestDTO) {
        return this.angularDataService.saveOrUpdateFmeRecord(params).pipe(
            map(res => res.body)
        );
    }

    reverseFmeRecord(params: FmeReverseRequestDTO) {
        return this.angularDataService.reverseFmeRecord(params).pipe(
            map(res => res.body)
        );
    }

    getFmeProcessReportTypeList(params: BaseRequestDTO ) {
        return this.angularDataService.getFmeProcessReportList(params).pipe(
            map(res => res.body)
        );
    }

    getFmeTypeToRptTypeRelList(params: BaseRequestDTO) {
        return this.angularDataService.getFmeTypeToRptTypeRelList(params).pipe(
            map(res => res.body)
        );
    }

    reassignFmeRecord(params: ReassignFmeRequestDTO) {
        return this.angularDataService.reassignFmeRecord(params).pipe(
            map(res => res.body)
        );
    }

    deleteFme(params: FmeDeleteRequestDTO) {
        return this.angularDataService.deleteFme(params).pipe(
            map(res => res.body)
        );
    }

    recordLockStatus(params: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(params).pipe(
            map(res => res.body)
        );
    }

    updateRecordLockWithNewSession(params: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(params).pipe(
            map(res => res.body)
        );
    }

    lockRecord(params: RecordLockingRequestDTO) {
        return this.angularDataService.lockRecord(params).pipe(
            map(res => res.body)
        );
    }

    unLockRecord(params: RecordLockingRequestDTO, cleanup?: boolean) {
        return this.angularDataService.unLockRecord( params, cleanup ).pipe(
            map(res => res.body)
        );
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(
            map(res => res.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(res => res.body)
        );
    }

    saveCustomElementDataForFme(params: FmeCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForFme(params).pipe(
            map(res => res.body)
        );
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(
            map(res => res.body)
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(res => res.body)
        );
    }

    validateDocumentReassignmentUser(request: PortalRequestDTO) {
        return this.angularDataService.validateDocumentReassignmentUser(request);
    }

    getFmeTypeListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.FME_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.TYPE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'fmeStyle',
                "caption":   lang.FME_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}