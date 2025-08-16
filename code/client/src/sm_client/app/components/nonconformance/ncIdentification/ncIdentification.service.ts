// LINT_TAG D9839E283AF929DA47068A0FF75B736AA8FB4ADB0E4B60ADC806E4E6AC6831A2
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "../../../common/dataservice/dto/baseRequestDTO.model";
import { CustomElementGetRequestDTO } from "../../../common/dataservice/dto/customElementGetRequestDTO.model";
import { EnableCustomDataCaptureRequestDTO } from "../../../common/dataservice/dto/enableCustomDataCaptureRequestDTO.model";
import { FindAssigneeRequestDTO } from "../../../common/dataservice/dto/findAssigneeRequestDTO.model";
import { GetGWorkOrderOperationStepsListRequestDTO } from "../../../common/dataservice/dto/getGWorkOrderOperationStepsListRequestDTO.model";
import { GetItemMasterQueryRequestDTO } from "../../../common/dataservice/dto/getItemMasterQueryRequestDTO.model";
import { GetReceiverTracebilityRequestDTO } from "../../../common/dataservice/dto/getReceiverTracebilityRequestDTO.model";
import { GSerialAssignRecordsForWosRequest } from "../../../common/dataservice/dto/gSerialAssignRecordsForWosRequest.model";
import { GtMasterRequestDTO } from "../../../common/dataservice/dto/gtMasterRequestDTO.model";
import { ItemMasterRequestDTO } from "../../../common/dataservice/dto/itemMasterRequestDTO.model";
import { NcAssocWorkOrdersListRequestDTO } from "../../../common/dataservice/dto/ncAssocWorkOrdersListRequestDTO.model";
import { NcBaseDTO } from "../../../common/dataservice/dto/ncBaseDTO.model";
import { NcCreateAndUpdateRequestDTO } from "../../../common/dataservice/dto/ncCreateAndUpdateRequestDTO.model";
import { NcCustomDataGetRequestDTO } from "../../../common/dataservice/dto/ncCustomDataGetRequestDTO.model";
import { NcCustomDataSaveRequestDTO } from "../../../common/dataservice/dto/ncCustomDataSaveRequestDTO.model";
import { NcHoldOrReleaseRequestDTO } from "../../../common/dataservice/dto/ncHoldOrReleaseRequestDTO.model";
import { NclineDListDTO } from "../../../common/dataservice/dto/nclineDListDTO.model";
import { NonconformanceGetRequestDTO } from "../../../common/dataservice/dto/nonconformanceGetRequestDTO.model";
import { OperationCodeRequestDTO } from "../../../common/dataservice/dto/operationCodeRequestDTO.model";
import { PartNumberRequestDTO } from "../../../common/dataservice/dto/partNumberRequestDTO.model";
import { ReassignNcRequestDTO } from "../../../common/dataservice/dto/reassignNcRequestDTO.model";
import { RIInspectSaveRequestDTO } from "../../../common/dataservice/dto/rIInspectSaveRequestDTO.model";
import { RITransactListRequestDTO } from "../../../common/dataservice/dto/rITransactListRequestDTO.model";
import { SaveMultipleReceiverForNcRequestDTO } from "../../../common/dataservice/dto/saveMultipleReceiverForNcRequestDTO.model";
import { SaveReceiverTracebilityForNcRequestDTO } from "../../../common/dataservice/dto/saveReceiverTracebilityForNcRequestDTO.model";
import { SerialNumberRangeRequestDTO } from "../../../common/dataservice/dto/serialNumberRangeRequestDTO.model";
import { SrCategoryListRequestDTO } from "../../../common/dataservice/dto/srCategoryListRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "../../../common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { SupplierNameRequestDTO } from "../../../common/dataservice/dto/supplierNameRequestDTO.model";
import { ValidatePartRequestDTO } from "../../../common/dataservice/dto/validatePartRequestDTO.model";
import { ValidateSerialNumbersRequestDTO } from "../../../common/dataservice/dto/validateSerialNumbersRequestDTO.model";
import { WorkCenterListRequestDTO } from "../../../common/dataservice/dto/workCenterListRequestDTO.model";
import { WorkOrderRequestDTO } from "../../../common/dataservice/dto/workOrderRequestDTO.model";
import { WoSerialNumbersRequestDTO } from "../../../common/dataservice/dto/woSerialNumbersRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { GetWorkOrderOperationStepsForMassUpdateRequestDTO } from "../../../common/dataservice/dto/getWorkOrderOperationStepsForMassUpdateRequestDTO.model";
import { NcSerialListRequestDTO } from "../../../common/dataservice/dto/ncSerialListRequestDTO.model";
import { NclineListDTO } from "../../../common/dataservice/dto/nclineListDTO.model";
import { NonconformanceLinkedCreateRequestDTO } from "../../../common/dataservice/dto/nonconformanceLinkedCreateRequestDTO.model";
import { NonconformanceDTO } from "../../../common/dataservice/dto/nonconformanceDTO.model";
import { Observable } from 'rxjs';
import { FracasIdentifierListResponseDTO } from "../../../common/dataservice/dto/fracasIdentifierListResponseDTO.model";
import { SupplierNameResponseDTO } from "../../../common/dataservice/dto/supplierNameResponseDTO.model";
import { LocationCodeListRequestDTO } from "../../../common/dataservice/dto/locationCodeListRequestDTO.model";
import { LocationFactoryRelListResponseDTO } from "../../../common/dataservice/dto/locationFactoryRelListResponseDTO.model";
import { LocationWorkCenterRelListResponseDTO } from "../../../common/dataservice/dto/locationWorkCenterRelListResponseDTO.model";
import { ChSerialEvaluationListResponseDTO } from "../../../common/dataservice/dto/chSerialEvaluationListResponseDTO.model";
import { ChEvaluationListDTO } from "../../../common/dataservice/dto/chEvaluationListDTO.model";
import { BaseDTO } from "../../../common/dataservice/dto/baseDTO.model";

@Injectable({
    providedIn: "root"
})
export class NcIdentificationService {
    constructor(private angularDataService: AngularDataService) {
    }

    saveNcIdentification(request: NcCreateAndUpdateRequestDTO) {
        return this.angularDataService.saveNcIdentification(request).pipe(map(result => result.body));
    }

    holdOrRelNc(request: NcHoldOrReleaseRequestDTO) {
        return this.angularDataService.holdOrRelNc(request).pipe(map(result => result.body));
    }

    reassignNc(request: ReassignNcRequestDTO) {
        return this.angularDataService.reassignNc(request).pipe(map(result => result.body));
    }

    getNcRecord(request: NonconformanceGetRequestDTO) {
        return this.angularDataService.getNcRecord(request).pipe(map(result => result.body));
    }

    validatePO(params: PartNumberRequestDTO) {
        return this.angularDataService.validatePO(params).pipe(map(result => result.body));
    }

    getPartDetail(params: ValidatePartRequestDTO) {
        return this.angularDataService.getPartDetail(params).pipe(map(result => result.body));
    }

    getWorkOrder(params: WorkOrderRequestDTO) {
        return this.angularDataService.getWorkOrder(params).pipe(map(result => result.body));
    }

    changeWorkOrderStatusToWIPIfRel(params: GetWorkOrderOperationStepsForMassUpdateRequestDTO) {
        return this.angularDataService.changeWorkOrderStatusToWIPIfRel(params).pipe(map(result => result.body));
    }

    getItemMasterList(params: GetItemMasterQueryRequestDTO) {
        return this.angularDataService.getItemMasterList(params).pipe(map(result => result.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(result => result.body));
    }

    getWoSerialNumbers(params: WoSerialNumbersRequestDTO) {
        return this.angularDataService.getWoSerialNumbers(params).pipe(map(result => result.body));
    }

    getGSerialAssignRecordsForWos(params: GSerialAssignRecordsForWosRequest) {
        return this.angularDataService.getGSerialAssignRecordsForWos(params).pipe(map(result => result.body));
    }

    saveNcDisposition(request: NclineDListDTO) {
        return this.angularDataService.saveNcDisposition(request).pipe(map(result => result.body));
    }

    findAssignee(params: FindAssigneeRequestDTO) {
        return this.angularDataService.findAssigneeList(params);
    }

    getSupplierList(params: SrCategoryListRequestDTO) {
        return this.angularDataService.getSupplierList(params).pipe(map(result => result.body));
    }

    validateSupplier(params: SupplierNameRequestDTO): Observable<SupplierNameResponseDTO> {
        return this.angularDataService.getSupplierName(params).pipe(map(result => result.body));
    }

    getNcMutipleReceivers(params: SaveMultipleReceiverForNcRequestDTO) {
        return this.angularDataService.getNcMutipleReceivers(params).pipe(map(result => result.body));
    }

    saveNcMutipleReceivers(params: SaveMultipleReceiverForNcRequestDTO) {
        return this.angularDataService.saveNcMutipleReceivers(params).pipe(map(result => result.body));
    }

    getReceiverTracebility(params: GetReceiverTracebilityRequestDTO) {
        return this.angularDataService.getReceiverTracebility(params).pipe(map(result => result.body));
    }

    autoAllocateReceiverTracebility(params: GetReceiverTracebilityRequestDTO) {
        return this.angularDataService.autoAllocateReceiverTracebility(params).pipe(map(result => result.body));
    }

    saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(params: SaveReceiverTracebilityForNcRequestDTO) {
        return this.angularDataService.saveReceiverTracebilityToNcSerialMasterAndNcSerialCreate(params).pipe(map(result => result.body));
    }

    updateAssociatedWorkOrders(params: NcAssocWorkOrdersListRequestDTO) {
        return this.angularDataService.updateAssociatedWorkOrders(params).pipe(map(result => result.body));
    }

    getAllCustomElements(params: CustomElementGetRequestDTO) {
        return this.angularDataService.getAllCustomElements(params).pipe(map(result => result.body));
    }

    updateRecordsToElementsRelation(params: EnableCustomDataCaptureRequestDTO) {
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(result => result.body));
    }

    getSavedCustomElementDataForNc(request: NcCustomDataGetRequestDTO) {
        return this.angularDataService.getSavedCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    saveCustomElementDataForNc(request: NcCustomDataSaveRequestDTO) {
        return this.angularDataService.saveCustomElementDataForNc(request).pipe(map(result => result.body));
    }

    getSupplierDefaultContacts(request: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(request).pipe(map(result => result.body));
    }

    getWorkOrderOperationStepsListFindForm(request: GetGWorkOrderOperationStepsListRequestDTO) {
        return this.angularDataService.getWorkOrderOperationStepsListFindForm(request).pipe(map(result => result.body));
    }

    getNcSerialCreate(request: NonconformanceGetRequestDTO) {
        return this.angularDataService.getNcSerialCreate(request).pipe(map(result => result.body));
    }

    validateSerialNumbers(request: ValidateSerialNumbersRequestDTO) {
        return this.angularDataService.validateSerialNumbers(request).pipe(map(result => result.body));
    }

    getSerialNumberRange(request: SerialNumberRangeRequestDTO) {
        return this.angularDataService.getSerialNumberRange(request).pipe(map(result => result.body));
    }

    getGTMasterRecord(request: GtMasterRequestDTO) {
        return this.angularDataService.getGTMasterRecord(request).pipe(map(result => result.body));
    }

    getFracasIdentifierList(request: BaseRequestDTO): Observable<FracasIdentifierListResponseDTO> {
        return this.angularDataService.getFracasIdentifierList(request).pipe(map(result => result.body));
    }

    getOperation(request: OperationCodeRequestDTO) {
        return this.angularDataService.getOperation(request).pipe(map(result => result.body));
    }

    riSaveRiCriteriaList(request: RIInspectSaveRequestDTO) {
        return this.angularDataService.riSaveRiCriteriaList(request).pipe(map(result => result.body));
    }

    saveRiTransactListFromNC(request: RITransactListRequestDTO) {
        return this.angularDataService.saveRiTransactListFromNC(request).pipe(map(result => result.body));
    }

    getAssociatedWorkOrders(request: NcBaseDTO) {
        return this.angularDataService.getAssociatedWorkOrders(request).pipe(map(result => result.body));
    }

    findWorkCenterList(request: WorkCenterListRequestDTO) {
        return this.angularDataService.findWorkCenterList(request).pipe(map(result => result.body));
    }

    getNcSerialList(request: NcSerialListRequestDTO) {
        return this.angularDataService.getNcSerialList(request).pipe(map(result => result.body));
    }

    saveNcDiscrepancy(request: NclineListDTO) {
        return this.angularDataService.saveNcDiscrepancy(request).pipe(map(result => result.body));
    }

    nonconformanceCreateFromLinked(request: NonconformanceLinkedCreateRequestDTO): Observable<NonconformanceDTO> {
        return this.angularDataService.nonconformanceCreateFromLinked(request).pipe(map(result => result.body));
    }

    getLocationFactoryRelList(params: LocationCodeListRequestDTO): Observable<LocationFactoryRelListResponseDTO> {
        return this.angularDataService.getLocationFactoryRelList(params).pipe(map(response => response.body));
    }

    getLocationWorkCenterRelList(params: LocationCodeListRequestDTO): Observable<LocationWorkCenterRelListResponseDTO> {
        return this.angularDataService.getLocationWorkCenterRelList(params).pipe(map(response => response.body));
    }

    updateChSerialEvaluation(params: ChSerialEvaluationListResponseDTO): Observable<BaseDTO> {
        return this.angularDataService.updateChSerialEvaluation(params).pipe(map(response => response.body));
    }

    saveChEvaluation(params: ChEvaluationListDTO): Observable<ChEvaluationListDTO> {
        return this.angularDataService.saveChEvaluation(params).pipe(map(response => response.body));
    }

    getAssociatedReceiversGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "caption":   lang["RECEIVER_NUM"],
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang["PO_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "caption":   lang["RELEASE_NUM"],
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang["LINE_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang["PART_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'wdsProject',
                "caption":   lang["PROJECT"],
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "caption":   lang["SUPPLIER"],
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang["SITE_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'inspBy',
                "caption":   lang["INSPECTED_BY"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_RECEIVED"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_INSPECTED"],
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'date',
                "caption":   lang["DUE_DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_COMPLETED"],
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "caption":   lang["LOT_QUANTITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
            },
        ];
        return columns;
    }

    getAssociatedWoGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "caption":      lang["WORK_ORDER"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partNumber',
                "caption":      lang["PART_NUMBER"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partRevision',
                "caption":      lang["PART_REVISION"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'orderQty',
                "caption":      lang["ORDER_QTY"],
                "dataType":     'number',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'project',
                "caption":      lang["PROJECT"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'planner',
                "caption":      lang["PLANNER"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'subjobNum',
                "caption":      lang["SUBJOB_NUM"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'customerId',
                "caption":      lang["CUSTOMER_ID"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'acctClassCode',
                "caption":      lang["ACCT_CLASS_CODE"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'workOrderType',
                "caption":      lang["WORK_ORDER_TYPE"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'woOffset',
                "caption":      lang["WO_OFFSET"],
                "dataType":     'number',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'woPriority',
                "caption":      lang["WO_PRIORITY"],
                "dataType":     'number',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'workSupervisor',
                "caption":      lang["WORK_SUPERVISOR"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'adddate',
                "caption":      lang["ADDDATE"],
                "dataType":     "datetime",
                "format":       "MM/dd/yyyy hh:mm:ss a",
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'jobdate',
                "caption":      lang["JOBDATE"],
                "dataType":     "datetime",
                "format":       "MM/dd/yyyy hh:mm:ss a",
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'schCompleteDate',
                "caption":      lang["SCH_COMPLETE_DATE"],
                "dataType":     "datetime",
                "format":       "MM/dd/yyyy hh:mm:ss a",
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang["BUSINESS_UNIT"],
                "dataType":     'string',
                "width":        '100',
                "allowEditing": false
            },
        ];
        return columns;
    }

    getTraceBySerialGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "caption":      lang["SERIAL_NUMBER"],
                "allowEditing": false
            }
        ];
        return columns;
    }

    getTraceByLotGridColumns(lang: Map<string, string>, isTraceBySerial: boolean): TipGridColumn[] {
        let columns: TipGridColumn[] = [

            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "caption":      lang["SERIAL_NUMBER"],
                "visible":      isTraceBySerial,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "caption":      lang["LOT_CODE"],
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "caption":      lang["HEAT_CODE"],
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "caption":      lang["DATE_CODE"],
                "allowEditing": true
            },
            {
                "alignment":       'center',
                "dataField":       'quantity',
                "caption":         lang["QUANTITY"],
                "validationRules": [ { "type": "required", "message": lang["QUANTITY_NOT_EMPTY"] } ],
                "dataType":        'number',
                "allowEditing":    !isTraceBySerial
            },
        ];
        return columns;
    }

    getSupplierListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "caption":   lang["NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'vName',
                "caption":   lang["NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'subtierType',
                "caption":   lang["SM_SUPPLIER_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'vStatus',
                "caption":   lang["MRP_STATUS"],
            },
            {
                "alignment": 'center',
                "dataField": 'parentVNumber',
                "caption":   lang["PARENT_SUPPLIER_ID"],
            },
            {
                "alignment": 'center',
                "dataField": 'toolMfgOnly',
                "caption":   lang["SUPPLIER_LIMITED_TO_TOOL_MANUFACTURING_ONLY"],
            },
            {
                "alignment": 'center',
                "dataField": 'issuingAgencyCode',
                "caption":   lang["ISSUING_AGENCY_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'enterprizeIdentifier',
                "caption":   lang["ENTERPRISE_IDENTIFIER"],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"],
            },
        ];

        return columns;
    }

    getTraceGridColumnsRI(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang["QUANTITY"],
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang["LOT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "caption":   lang["HEAT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "caption":   lang["DATE_CODE"],
                "width":     110
            }

        ];
        return columns;
    }

    getTraceGridColumnsWO(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            }

        ];
        return columns;
    }

    getSelectNcLetterGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang["NC_LETTER"],
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "caption":   lang["QUANTITY"],
                "width":     110
            },
        ];
        return columns;
    }

    getNcSerialListGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "dataType":  'string',
                "sortOrder": 'asc',
                "caption":   lang["NC_NUMBER"],
                "cellTemplate": "NcNumberViewTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'ncPn',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncStatus',
                "dataType":  'string',
                "caption":   lang["STATUS"]
            },
            {
                "alignment": 'center',
                "dataField": 'sn',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncDateCreat',
                "dataType":  "datetime",
                "format":    "MM/dd/yyyy hh:mm:ss a",
                "caption":   lang["DATE_CREATED"]
            }

        ];
        return columns;
    }
}
