'use strict';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { IpRecordDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipRecordDeleteRequestDTO.model';
import { GetGWorkOrderOperationStepsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model';
import { IpCheckSkipLotRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCheckSkipLotRecordRequestDTO.model';
import { GProcessCodeByOperationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gProcessCodeByOperationRequestDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { OperationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model';
import { IPFaiRecordRequestDTO } from 'src/sm_client/app/common/dataservice/dto/iPFaiRecordRequestDTO.model';
import { CustomElementGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { WorkOrderRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model';
import { IPWorkOrderSerialListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/iPWorkOrderSerialListRequestDTO.model';
import { WorkOrderSnOperationsListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderSnOperationsListRequestDTO.model';
import { SerialDispositionRequestDTO } from 'src/sm_client/app/common/dataservice/dto/serialDispositionRequestDTO.model';
import { SFEClockRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeClockRequestDTO.model';
import { NonconformanceGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceGetRequestDTO.model';
import { IpCustomDataGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCustomDataGetRequestDTO.model';
import { AttachmentCopyRequestDTO } from 'src/sm_client/app/common/dataservice/dto/attachmentCopyRequestDTO.model';
import { ValidateSerialNumbersRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateSerialNumbersRequestDTO.model';
import { SerialNumberRangeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model';
import { EnableCustomDataCaptureRequestDTO } from 'src/sm_client/app/common/dataservice/dto/enableCustomDataCaptureRequestDTO.model';
import { IpCustomDataSaveRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipCustomDataSaveRequestDTO.model';
import { AutoFillInspectionProcessCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/autoFillInspectionProcessCodeRequestDTO.model';
import { ItemMasterHoldRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterHoldRequestDTO.model';
import { FindFormProjectListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/findFormProjectListRequestDTO.model';
import { MemoRequestDTO } from 'src/sm_client/app/common/dataservice/dto/memoRequestDTO.model';
import { TraceableElementDTO } from 'src/sm_client/app/common/dataservice/dto/traceableElementDTO.model';
import { DefectDTO } from 'src/sm_client/app/common/dataservice/dto/defectDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { IpTypeSaveDeleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipTypeSaveDeleteRequestDTO.model';
import { IpReverseRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipReverseRequestDTO.model';
import { IpModifyKeyDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ipModifyKeyDataRequestDTO.model';
import { IPInspectDetailRequestDTO } from 'src/sm_client/app/common/dataservice/dto/iPInspectDetailRequestDTO.model';
import { IPInspectionResponseDTO } from 'src/sm_client/app/common/dataservice/dto/iPInspectionResponseDTO.model';
import { LocationCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/locationCodeListRequestDTO.model';
import { LocationFactoryRelListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/locationFactoryRelListResponseDTO.model';
import { Observable } from 'rxjs';
import { GProcessCodeResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gProcessCodeResponseDTO.model';
import { InspectTypeListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/inspectTypeListResponseDTO.model';
import { IPSetupResponseDTO } from 'src/sm_client/app/common/dataservice/dto/iPSetupResponseDTO.model';

@Injectable({
    providedIn: "root"
})
export class IpInspectService {
    constructor(private angularDataService: AngularDataService) {
    }

    deleteIpRecord(params: IpRecordDeleteRequestDTO) {
        return this.angularDataService.deleteIpRecord(params).pipe(map(result => result.body));
    }

    findWorkOrderOperationStepsList(params: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.angularDataService.findWorkOrderOperationStepsList(params);
    }

    ipCheckSkipLotRecord(params: IpCheckSkipLotRecordRequestDTO) {
        return this.angularDataService.ipCheckSkipLotRecord(params).pipe(map(result => result.body));
    }

    getProcessCodeByOperationStep(params: GProcessCodeByOperationRequestDTO): Observable<GProcessCodeResponseDTO> {
        return this.angularDataService.getProcessCodeByOperationStep(params).pipe(
            map(result => result.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(result => result.body));
    }

    getOperation(params: OperationCodeRequestDTO) {
        return this.angularDataService.getOperation(params).pipe(
            map(response => response.body)
        );
    }

    getIPInspectListForPartNumber(params: string) {
        return this.angularDataService.getIPInspectListForPartNumber(params).pipe(
            map(response => response.body)
        );
    }

    getNCListForPartNumber(partNumber: string, isShowLimitedRecord?: boolean, ncStatus?: string, serialList?: string[]) {
        return this.angularDataService.getNCListForPartNumber(partNumber, isShowLimitedRecord, ncStatus, serialList).pipe(
            map(response => response.body)
        );
    }

    findFaiIpRecords(params: IPFaiRecordRequestDTO) {
        return this.angularDataService.findFaiIpRecords(params).pipe(
            map(response => response.body)
        );
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(
            map(response => response.body)
        );
    }

    lockRecord(params: RecordLockingRequestDTO) {
        return this.angularDataService.lockRecord(params).pipe(
            map(response => response.body)
        );
    }

    recordLockStatus(params: RecordLockingRequestDTO) {
        return this.angularDataService.recordLockStatus(params).pipe(
            map(response => response.body)
        );
    }
    
    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(
            map(response => response.body)
        );
    }

    getWorkOrderSerialList(params: IPWorkOrderSerialListRequestDTO) {
        return this.angularDataService.getWorkOrderSerialList(params).pipe(
            map(response => response.body)
        );
    }
    
    getNotCompleteSnOperations(params: WorkOrderSnOperationsListRequestDTO) {
        return this.angularDataService.getNotCompleteSnOperations(params).pipe(
            map(response => response.body)
        );
    }

    getSerialDispositionFail(params: SerialDispositionRequestDTO) {
        return this.angularDataService.getSerialDispositionFail(params).pipe(
            map(response => response.body)
        );
    }

    getSfeClockState(params?: SFEClockRequestDTO) {
        return this.angularDataService.getSfeClockState(params);
    }
    
    getNcRecord(params: NonconformanceGetRequestDTO) {
        return this.angularDataService.getNcRecord(params).pipe(
            map(response => response.body)
        );
    }

    getSavedCustomElementDataForIp(params: IpCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForIp(params).pipe(
            map(response => response.body)
        );
    }
    
    copyAttachments(params: AttachmentCopyRequestDTO) {
        return this.angularDataService.copyAttachments(params);
    }
    
    validateSerialNumbers(params: ValidateSerialNumbersRequestDTO) {
        return this.angularDataService.validateSerialNumbers(params).pipe(
            map(response => response.body)
        );
    }

    getSerialNumberRange(params: SerialNumberRangeRequestDTO) {
        return this.angularDataService.getSerialNumberRange(params).pipe(
            map(response => response.body)
        );
    }
    
    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(
            map(response => response.body)
        );
    }
    
    saveCustomElementDataForIp(params: IpCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForIp(params).pipe(
            map(response => response.body)
        );
    }

    getAutoFillingInspectionProcessCodes(params: AutoFillInspectionProcessCodeRequestDTO) {
        return this.angularDataService.getAutoFillingInspectionProcessCodes(params).pipe(
            map(response => response.body)
        );
    }
    
    updateRecordLockWithNewSession(params: RecordLockingRequestDTO) {
        return this.angularDataService.updateRecordLockWithNewSession(params).pipe(
            map(response => response.body)
        );
    }

    getItemMasterHoldList(params: ItemMasterHoldRequestDTO) {
        return this.angularDataService.getItemMasterHoldList(params).pipe(
            map(response => response.body)
        );
    }

    getProjectList(params: FindFormProjectListRequestDTO) {
        return this.angularDataService.getProjectList(params);
    }

    getMemoText(params: MemoRequestDTO) {
        return this.angularDataService.getMemoText(params).pipe(map(response => response.body));
    }

    getIPPwAdmin() {
        return this.angularDataService.getIPPwAdmin().pipe(map(response => response.body));
    }

    appendToNonconformance(ncNumber: string, businessUnit: string, loginId: string, ipsn: number, defects: DefectDTO[], 
        traceableElements: TraceableElementDTO[], operationCode: string, stepOrder: number, stepOrderSub: number) {
        return this.angularDataService.appendToNonconformance(ncNumber, businessUnit, loginId, ipsn, defects, traceableElements, operationCode, stepOrder, stepOrderSub).pipe(
            map(response => response.body));
    }

    reverseNonconformance(ncNumber: string, businessUnit: string, loginId: string) {
        return this.angularDataService.reverseNonconformance(ncNumber, businessUnit, loginId).pipe(
            map(response => response.body));
    }

    getNcPwAdmin(params: pwAdminRequestDTO) {
        return this.angularDataService.getNcPwAdmin(params).pipe(map(response => response.body));
    }

    getIPTypeList(): Observable<InspectTypeListResponseDTO> {
        return this.angularDataService.getIPTypeList().pipe(map(response => response.body));
    }

    saveIpdateDeleteIpType(params: IpTypeSaveDeleteRequestDTO) {
        return this.angularDataService.saveIpdateDeleteIpType(params).pipe(map(response => response.body));
    }

    reverseInspectionRecord(params: IpReverseRequestDTO) {
        return this.angularDataService.reverseInspectionRecord(params).pipe(map(response => response.body));
    }

    updateIpKeyData(params: IpModifyKeyDataRequestDTO) {
        return this.angularDataService.updateIpKeyData(params).pipe(map(response => response.body));
    }

    getIpSetup(): Observable<IPSetupResponseDTO> {
        return this.angularDataService.getIpSetup().pipe(map(response => response.body));
    }

    getIpInspectionDetails(params: IPInspectDetailRequestDTO) {
        return this.angularDataService.getIpInspectionDetails(params).pipe(map(response => response.body));
    }

    loadIpAttachments(params: IPInspectionResponseDTO) {
        return this.angularDataService.loadIpAttachments(params).pipe(map(response => response.body));
    }

    createIpRecord(params: IPInspectionResponseDTO) {
        return this.angularDataService.createIpRecord(params).pipe(map(response => response.body));
    }

    getWorkOrderOperationStepsListFindForm(params: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.angularDataService.getWorkOrderOperationStepsListFindForm(params).pipe(map(response => response.body));
    }

    getLocationFactoryRelList(params: LocationCodeListRequestDTO): Observable<LocationFactoryRelListResponseDTO> {
        return this.angularDataService.getLocationFactoryRelList(params).pipe(map(response => response.body));
    }

    getModifyKeyDataColumns(lang: any) {
        let columns: TipGridColumn[] = [ {
            "alignment":    "center",
            "dataField":    "serialNum",
            "caption":      lang.SERIAL_NUMBER,
            "allowEditing": true
        },
        {
            "alignment":     "center",
            "dataField":     "dateCode",
            "caption":       lang.DATE_CODE,
            "allowEditing":  true,
            "customizeText": function (cell) {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":     "center",
            "dataField":     "lotCode",
            "caption":       lang.LOT_CODE,
            "allowEditing":  true,
            "customizeText": function (cell) {
                return cell.valueText.toUpperCase();
            }
        },
        {
            "alignment":     "center",
            "dataField":     "heatCode",
            "caption":       lang.HEAT_CODE,
            "allowEditing":  true,
            "customizeText": function (cell) {
                return cell.valueText.toUpperCase();
            }
        }
        ];

        return columns;
    }
}
