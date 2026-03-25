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
import type { IpInspectCommonController } from './ipInspectCommon.controller';
import { populateCustomerName } from '../../utils/customerUtils';
import { TipQaUiElement } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';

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

    /**
     * Centralized UI field configuration for IP Inspection creation form.
     */
    getCreateUiFields(context: IpInspectCommonController): { createView: TipQaUiElement[], adminDrawerView: TipQaUiElement[] } {
        const createView: TipQaUiElement[] = [
            {
                "id":                  "typeCode",
                "elementType":         context.isInitiating ? "input" : "searchableinput",
                "displayLabelID":      "IP_TYPE",
                "isVisible":           true,
                "isReadOnly":          !!context.isInitiating,
                "isRequired":          !context.isFromIpUiConfig(),
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "typeCode",
                "optionValues":        "ipTypeMRUValues",
                "ngBlurEvent":         context.typeCodeShift.bind(context),
                "ngEnterEvent":        context.typeCodeShift.bind(context),
                "ngMouseDownEvent":    context.ipTypeEllipsisClicked.bind(context),
                "helpdoc_key":         "IP_TYPE_USED_FOR_IP_INSP"
            },
            {
                "id":                  "lotQty",
                "elementType":         "number",
                "displayLabelID":      "INSPQTY",
                "isVisible":           true,
                "isReadOnly":          context.domain.locus() == "SFE" ? context.isSerialized() : false,
                "isRequired":          !context.isFromIpUiConfig(),
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "lotQty",
                "numMinValue":         1,
                "numMaxValue":         9999999999,
                "helpdoc_key":         "INSPECTION_QUANTITY"
            },
            {
                "id":                  "iptype",
                "elementType":         "dropdownOper",
                "displayLabelID":      "DEFAULT_INSPECTION_TYPE",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          !context.isFromIpUiConfig(),
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "iptype",
                "dropdownselection":   "enumTypes",
                "ngChangeEvent":       context.iptypeChange.bind(context),
                "helpdoc_key":         "INSPECTION_TYPE"
            },
            {
                "id":                  "hostOrderNumber",
                "elementType":         "input",
                "displayLabelID":      "HOST_ORDER_NUMBER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "hostOrderNumber",
                "maxlength":           130,
                "helpdoc_key":         "HOST_ORDER_NUMBER"
            },
            {
                "id":                  "workOrder",
                "elementType":         "searchableinput",
                "displayLabelID":      "WORK_ORDER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "workOrder",
                "ngClickEvent":        context.openWorkOrderFind.bind(context),
                "maxlength":           50,
                "ngChangeEvent":       context.workOrderChanged.bind(context),
                "ngBlurEvent":         context.getWorkOrderData.bind(context),
                "helpdoc_key":         "WORK_ORDER"
            },
            {
                "id":                  "partNumber",
                "elementType":         "searchableinput",
                "displayLabelID":      "PART_NUMBER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       context.preventIpCreationForHoldItemMaster,
                "dataSource":          context.newRec(),
                "bindValue":           "partNumber",
                "ngClickEvent":        context.openPartFind.bind(context),
                "ngChangeEvent":       context.partNumberChanged.bind(context),
                "ngBlurEvent":         context.partSubLoad.bind(context),
                "maxlength":           50,
                "helpdoc_key":         "PART_NUMBER"
            },
            {
                "id":                  "partDesc",
                "elementType":         "input",
                "displayLabelID":      "PART_DESCRIPTION",
                "isVisible":           true,
                "isReadOnly":          true,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "partDesc",
                "helpdoc_key":         "PART_DESCRIPTION"
            },
            {
                "id":                  "partRevision",
                "elementType":         "input",
                "displayLabelID":      "PART_REVISION",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "partRevision",
                "maxlength":           20,
                "helpdoc_key":         "PART_REVISION"
            },
            {
                "id":                  "operationCode",
                "elementType":         "searchableinput",
                "displayLabelID":      "OPERATION_CODE",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          !context.isFromIpUiConfig(),
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "operationCode",
                "ngBlurEvent":         context.getOperationCodeData.bind(context),
                "ngClickEvent":        context.openOperationCodeFindForm.bind(context),
                "maxlength":           15,
                "helpdoc_key":         "OPERATION_CODE"
            },
            {
                "id":                  "stepOrder",
                "elementType":         "searchablenumber",
                "displayLabelID":      "STEP_ORDER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "stepOrder",
                "ngClickEvent":        context.openStepSubStepFindForm.bind(context),
                "maxlength":           10,
                "helpdoc_key":         "STEP_ORDER_SUB_STEP_ORDER",
                "ngChangeEvent":       context.operationStepChanged.bind(context),
                "ngBlurEvent":         context.opStepBlurred.bind(context)
            },
            {
                "id":                  "stepOrderSub",
                "elementType":         "searchablenumber",
                "displayLabelID":      "SUB_STEP_ORDER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "stepOrderSub",
                "ngClickEvent":        context.openStepSubStepFindForm.bind(context),
                "maxlength":           10,
                "helpdoc_key":         "STEP_ORDER_SUB_STEP_ORDER",
                "ngChangeEvent":       context.operationStepChanged.bind(context),
                "ngBlurEvent":         context.opStepBlurred.bind(context)
            },
            {
                "id":                  "project",
                "elementType":         "searchableinput",
                "displayLabelID":      "PROJECT",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "project",
                "ngClickEvent":        context.openProjectFind.bind(context),
                "maxlength":           50,
                "helpdoc_key":         "PROJECT",
                "ngBlurEvent":         context.getProjectData.bind(context)
            },
            {
                "id":                  "contract",
                "elementType":         "searchableinput",
                "displayLabelID":      "CONTRACT",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "contract",
                "ngClickEvent":        context.openContractFind.bind(context),
                "maxlength":           130,
                "helpdoc_key":         "CONTRACT"
            },
            {
                "id":                  "workCenter",
                "elementType":         "searchableinput",
                "displayLabelID":      "WORK_CENTER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "workCenter",
                "ngClickEvent":        context.openWorkCenterFind.bind(context),
                "maxlength":           30,
                "helpdoc_key":         "WORK_CENTER"
            },
            {
                "id":                  "location",
                "elementType":         "searchableinput",
                "displayLabelID":      "LOCATION_CODE",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "location",
                "ngClickEvent":        context.openLocationFind.bind(context),
                "maxlength":           60,
                "helpdoc_key":         "LOCATION_CODE",
                "ngBlurEvent":         context.locationCodeOrFactoryCodeChanged.bind(context)
            },
            {
                "id":                  "drawingRev",
                "elementType":         "input",
                "displayLabelID":      "DRAWING_REVISION",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "drawingRev",
                "maxlength":           10,
                "helpdoc_key":         "DRAWING_REVISION"
            },
            {
                "id":                  "factoryCode",
                "elementType":         "searchableinput",
                "displayLabelID":      "FACTORY_CODE",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "factoryCode",
                "ngClickEvent":        context.openFactoryFind.bind(context),
                "maxlength":           10,
                "helpdoc_key":         "FACTORY_CODE",
                "ngBlurEvent":         context.locationCodeOrFactoryCodeChanged.bind(context)
            },
            {
                "id":                  "programCode",
                "elementType":         "searchableinput",
                "displayLabelID":      "PROGRAM_CODE",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "programCode",
                "ngClickEvent":        context.openProgramFind.bind(context),
                "maxlength":           20,
                "helpdoc_key":         "PROGRAM_CODE"
            },
            {
                "id":                  "warehouse",
                "elementType":         "searchableinput",
                "displayLabelID":      "WAREHOUSE",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "warehouse",
                "ngClickEvent":        context.openWarehouseFind.bind(context),
                "maxlength":           8,
                "helpdoc_key":         "WAREHOUSE"
            },
            {
                "id":                  "reinspect",
                "elementType":         "checkbox",
                "displayLabelID":      "REINSPECTION",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "reinspect",
                "ngChangeEvent":       context.reinspectChanged.bind(context),
                "helpdoc_key":         "REINSPECTION_CB"
            },
            {
                "id":                  "salesOrderNumber",
                "elementType":         "input",
                "displayLabelID":      "SALES_ORDER_NUM",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "salesOrderNumber",
                "maxlength":           20,
                "helpdoc_key":         "SALES_ORDER_NUMBER"
            },
            {
                "id":                  "salesOrderLineNumber",
                "elementType":         "input",
                "displayLabelID":      "SALES_ORDER_LINE",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "salesOrderLineNumber",
                "maxlength":           10,
                "helpdoc_key":         "SALES_ORDER_LINE_ITEM"
            },
            {
                "id":                  "partGroup",
                "elementType":         "searchableinput",
                "displayLabelID":      "PART_GROUP",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "partGroup",
                "ngClickEvent":        context.openPartGroupFind.bind(context)
            }];

        const adminDrawerView: TipQaUiElement[] = [
            {
                "id":                  "ipsn",
                "elementType":         "input",
                "displayLabelID":      "INSPECTION_SEQUENCE_NUMBER",
                "isVisible":           true,
                "isReadOnly":          true,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "ipsn",
            },
            {
                "id":                  "inspStatus",
                "elementType":         "input",
                "displayLabelID":      "INSPECTION_STATUS",
                "isVisible":           true,
                "isReadOnly":          true,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "inspStatus",

            },
            {
                "id":                  "partCriticalityCode",
                "maxlength":           15,
                "elementType":         "searchableinput",
                "displayLabelID":      "PART_CRITICALITY",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "partCriticalityCode",
                "ngClickEvent":        context.openPartCriticalityFindForm.bind(context)
            },
            {
                "id":                  "commRefNum",
                "maxlength":           81,
                "elementType":         "searchableinput",
                "displayLabelID":      "COMMODITY_CODE",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "commRefNum",
                "ngClickEvent":        context.openCommodityFind.bind(context),

            },
            {
                "id":                  "productGroup",
                "elementType":         "searchableinput",
                "displayLabelID":      "PRODUCT_GROUP",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "productGroup",
                "ngClickEvent":        context.openProdGroupFind.bind(context),
                "maxlength":           16
            },
            {
                "id":                  "productSubgroup",
                "maxlength":           10,
                "elementType":         "searchableinput",
                "displayLabelID":      "PRODUCT_SUB_GROUP",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "productSubgroup",
                "ngClickEvent":        context.openProdSubGroupFind.bind(context),

            },
            {
                "id":                  "currentOperation",
                "elementType":         "input",
                "displayLabelID":      "CURRENT_OPERATION",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "currentOperation",

            },
            {
                "id":                  "currentOperDesc",
                "elementType":         "input",
                "displayLabelID":      "CURRENT_OPERATION_DESCRIPTION",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "currentOperDesc",

            },
            {
                "id":                  "drawingNumber",
                "elementType":         "input",
                "displayLabelID":      "DRAWING_NUMBER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "drawingNumber",

            },
            {
                "id":                  "customerNumber",
                "maxlength":           30,
                "elementType":         "searchableinput",
                "displayLabelID":      "CUSTOMER_NUM",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "customerNumber",
                "ngClickEvent":        context.openCustomerFind.bind(context),
                "ngBlurEvent":         () => populateCustomerName(context.newRec, context.angularDataService),

            },
            {
                "id":                  "customerName",
                "maxlength":           80,
                "elementType":         "mixedcasesearchableinputnouserentry",
                "displayLabelID":      "CUSTOMER_NAME",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "customerName",
                "ngClickEvent":        context.openCustomerFind.bind(context),

            },
            {
                "id":                  "fracasIdentifier",
                "maxlength":           15,
                "elementType":         "searchableinput",
                "displayLabelID":      "FRACAS_IDENTIFIER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "fracasIdentifier",
                "ngClickEvent":        context.openFracasIdentifierFindForm.bind(context)
            },
            {
                "id":                  "partPlanner",
                "maxlength":           12,
                "elementType":         "searchableinput",
                "displayLabelID":      "PLANNER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "partPlanner",
                "ngClickEvent":        context.findPlanner.bind(context),
            },
            {
                "id":                  "orderDate",
                "elementType":         "date",
                "displayLabelID":      "DATE_RELEASED",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "orderDate",

            },
            {
                "id":                  "dueDate",
                "elementType":         "date",
                "displayLabelID":      "DATE_COMPLETE_SCHED",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "dueDate",

            },
            {
                "id":                  "dateInsp",
                "elementType":         "input",
                "displayLabelID":      "DATE_INSPECTION_STARTED",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "dateInsp",
                "isLockIconVisible":   !context.ipTypeParamsDomain?.showIpTypeHistory
            },
            {
                "id":                  "startedBy",
                "elementType":         "input",
                "displayLabelID":      "STARTED_BY",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "startedBy",
                "isDrilldown":         true,
                "drilldownClickEvent": context.drilldownStartedBy.bind(context)
            },
            {
                "id":                  "workSupervisor",
                "maxlength":           8,
                "elementType":         "searchableinput",
                "displayLabelID":      "WORK_SUPERVISOR",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "workSupervisor",
                "ngClickEvent":        context.findSuper.bind(context),
                "isDrilldown":         true,
                "drilldownClickEvent": context.drilldownWorkSupervisor.bind(context),
            },
            {
                "id":                  "mfgProcessRef",
                "elementType":         "input",
                "displayLabelID":      "MFG_PROCESS_REF",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "mfgProcessRef",

            },
            {
                "id":                  "mfgPartNumber",
                "maxlength":           50,
                "elementType":         "searchableinput",
                "displayLabelID":      "MFG_PART_NUMBER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "mfgPartNumber",
                "ngClickEvent":        context.openMfgPartFindForm.bind(context)
            },
            {
                "id":                  "supplierPartNumber",
                "maxlength":           50,
                "elementType":         "searchableinput",
                "displayLabelID":      "SUPPLIER_PART_NUMBER",
                "isVisible":           true,
                "isReadOnly":          false,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "supplierPartNumber",
                "ngClickEvent":        context.openSupPartFindForm.bind(context)
            },
            {
                "id":                  "projectDesc",
                "elementType":         "input",
                "displayLabelID":      "PROJECT_DESC",
                "isVisible":           true,
                "isReadOnly":          true,
                "isRequired":          false,
                "drawRedBorder":       false,
                "dataSource":          context.newRec(),
                "bindValue":           "projectDesc",
                "maxlength":           60,
                "helpdoc_key":         "PROJECT_DESC"
            }
        ];

        const showHistory = context.ipTypeParamsDomain?.showIpTypeHistory;
        [ ...createView, ...adminDrawerView ].forEach(el => {
            if (el.isReadOnly !== true) {
                if (el.isLockIconVisible === undefined) el.isLockIconVisible = false;
                if (el.isRequiredIconVisible === undefined) el.isRequiredIconVisible = !showHistory;
                if (el.isLookupIconVisible === undefined) el.isLookupIconVisible = !showHistory;
                if (el.isNullIconVisible === undefined) el.isNullIconVisible = !showHistory;
                if (el.isValidationIconVisible === undefined) el.isValidationIconVisible = !showHistory;
            }
        });

        return {
            createView,
            adminDrawerView
        };
    }
}
