import { Injectable } from "@angular/core";
import { AngularDataService } from "../../common/dataservice/angularDataService.service";
import { map } from "rxjs/operators";
import { AmCustomDataGetRequestDTO } from "../../common/dataservice/dto/amCustomDataGetRequestDTO.model";
import { AmCustomDataSaveRequestDTO } from "../../common/dataservice/dto/amCustomDataSaveRequestDTO.model";
import { AmDeleteScheduledAuditRequestDTO } from "../../common/dataservice/dto/amDeleteScheduledAuditRequestDTO.model";
import { AmReactivateScheduledAuditRequestDTO } from "../../common/dataservice/dto/amReactivateScheduledAuditRequestDTO.model";
import { AmReverseAuditRequestDTO } from "../../common/dataservice/dto/amReverseAuditRequestDTO.model";
import { AmTypeUpdateSaveRequestDTO } from "../../common/dataservice/dto/amTypeUpdateSaveRequestDTO.model";
import { AuditIdentificationRequestDTO } from "../../common/dataservice/dto/auditIdentificationRequestDTO.model";
import { AuditSchedulingTypeRequestDTO } from "../../common/dataservice/dto/auditSchedulingTypeRequestDTO.model";
import { BaseRequestDTO } from "../../common/dataservice/dto/baseRequestDTO.model";
import { CustomElementGetRequestDTO } from "../../common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { MemoRequestDTO } from "../../common/dataservice/dto/memoRequestDTO.model";
import { RecordLockingRequestDTO } from "../../common/dataservice/dto/recordLockingRequestDTO.model";
import { SaveAuditRequestDTO } from "../../common/dataservice/dto/saveAuditRequestDTO.model";
import { LocationCodeRequestDTO } from "../../common/dataservice/dto/locationCodeRequestDTO.model";
import { FactoryCodeListRequestDTO } from "../../common/dataservice/dto/factoryCodeListRequestDTO.model";
import { RecordLockingResponseDTO } from "../../common/dataservice/dto/recordLockingResponseDTO.model";
import { Observable, Subject } from "rxjs";
import { HttpResponse } from "@angular/common/http";
import { AuditSaveResponseDTO } from "../../common/dataservice/dto/auditSaveResponseDTO.model";
import { TipGridColumn } from "../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class AuditProcessService {
    constructor(private angularDataService: AngularDataService) {}

    private navigateSubject = new Subject<{ action: string }>();

    private loadDataSubject = new Subject<void>();

    private dataLoadedSubject = new Subject<any>();

    public loadData$ = this.loadDataSubject.asObservable();

    public dataLoaded$ = this.dataLoadedSubject.asObservable();

    deleteAudit(params: AmDeleteScheduledAuditRequestDTO) {
        return this.angularDataService.deleteAudit(params).pipe(
            map(res => res.body)
        );
    }

    reactivateAudit(params: AmReactivateScheduledAuditRequestDTO) {
        return this.angularDataService.reactivateAudit(params).pipe(
            map(res => res.body)
        );
    }

    getAuditSchedulingTypeSelect(params: AuditSchedulingTypeRequestDTO) {
        return this.angularDataService.getAuditSchedulingTypeSelect(params).pipe(
            map(res => res.body)
        );
    }

    unlockAudit(params: AuditIdentificationRequestDTO | SaveAuditRequestDTO, cleanup: boolean) {
        return (this.angularDataService.unlockAudit(params, cleanup) as Observable<HttpResponse<RecordLockingResponseDTO>>).pipe(
            map(res => res.body)
        );
    }

    reverseAudit(params: AmReverseAuditRequestDTO) {
        return this.angularDataService.reverseAudit(params).pipe(
            map(res => res.body)
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(res => res.body)
        );
    }

    getSavedCustomElementDataForAm(params: AmCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForAm(params).pipe(
            map(res => res.body)
        );
    }

    saveCustomElementDataForAm(params: AmCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForAm(params).pipe(
            map(res => res.body)
        );
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(
            map(res => res.body)
        );
    }

    getAMPwadmin() {
        return this.angularDataService.getAMPwadmin().pipe(
            map(res => res.body)
        );
    }

    lockRecord(params: RecordLockingRequestDTO) {
        return this.angularDataService.lockRecord(params).pipe(
            map(res => res.body)
        );
    }

    recordLockStatus(params: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(params).pipe(
            map(res => res.body)
        );
    }

    getLocationCodeList(params: LocationCodeRequestDTO) {
        return this.angularDataService.getLocationCodeList(params).pipe(
            map(res => res.body)
        );
    }

    getFactoryCodeList(params: FactoryCodeListRequestDTO) {
        return this.angularDataService.getFactoryCodeList(params).pipe(
            map(res => res.body)
        );
    }

    getFracasIdentifierList(params: BaseRequestDTO) {
        return this.angularDataService.getFracasIdentifierList(params).pipe(
            map(res => res.body)
        );
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(
            map(res => res.body)
        );
    }

    updateSaveAmTypeRecord(params: AmTypeUpdateSaveRequestDTO) {
        return this.angularDataService.updateSaveAmTypeRecord(params).pipe(
            map(res => res.body)
        );
    }

    updateRecordLockWithNewSession(params: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(params).pipe(
            map(res => res.body)
        );
    }

    getAmTypeListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'auditTypeCode',
                "caption":   lang.TYPE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'typeRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'typeOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }

    navigate$ = this.navigateSubject.asObservable();

  // Method to trigger navigation for each action
  navigateToFirstRecord() {
    this.navigateSubject.next({ action: 'first' });
  }

  navigateToPreviousRecord() {
    this.navigateSubject.next({ action: 'previous' });
  }

  navigateToNextRecord() {
    this.navigateSubject.next({ action: 'next' });
  }

  navigateToLastRecord() {
    this.navigateSubject.next({ action: 'last' });
  }

  triggerDataLoad() {
    this.loadDataSubject.next();
  }

  notifyDataLoaded(data: any) {
    this.dataLoadedSubject.next(data);
  }


}