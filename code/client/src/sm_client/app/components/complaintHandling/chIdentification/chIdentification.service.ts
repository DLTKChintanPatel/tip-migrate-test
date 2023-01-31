import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { BaseRequestDTO } from "src/sm_client/app/common/dataservice/dto/baseRequestDTO.model";
import { ChCreateAndUpdateRequestDTO } from "src/sm_client/app/common/dataservice/dto/chCreateAndUpdateRequestDTO.model";
import { ChRecordGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/chRecordGetRequestDTO.model";
import { ChSerialProductDTO } from "src/sm_client/app/common/dataservice/dto/chSerialProductDTO.model";
import { CustomElementGetRequestDTO } from "src/sm_client/app/common/dataservice/dto/customElementGetRequestDTO.model";
import { CustomerRequestDTO } from "src/sm_client/app/common/dataservice/dto/customerRequestDTO.model";
import { FindAssigneeRequestDTO } from "src/sm_client/app/common/dataservice/dto/findAssigneeRequestDTO.model";
import { GetItemMasterQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryRequestDTO.model";
import { GetReceiverTracebilityRequestDTO } from "src/sm_client/app/common/dataservice/dto/getReceiverTracebilityRequestDTO.model";
import { ItemMasterRequestDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model";
import { PartNumberRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberRequestDTO.model";
import { ReassignChRequestDTO } from "src/sm_client/app/common/dataservice/dto/reassignChRequestDTO.model";
import { SerialNumberRangeRequestDTO } from "src/sm_client/app/common/dataservice/dto/serialNumberRangeRequestDTO.model";
import { SourceCodeListRequestDTO } from "src/sm_client/app/common/dataservice/dto/sourceCodeListRequestDTO.model";
import { SrCategoryListRequestDTO } from "src/sm_client/app/common/dataservice/dto/srCategoryListRequestDTO.model";
import { SupplierDefaultContactRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierDefaultContactRequestDTO.model";
import { SupplierNameRequestDTO } from "src/sm_client/app/common/dataservice/dto/supplierNameRequestDTO.model";
import { ValidatePartRequestDTO } from "src/sm_client/app/common/dataservice/dto/validatePartRequestDTO.model";
import { ValidateSerialNumbersRequestDTO } from "src/sm_client/app/common/dataservice/dto/validateSerialNumbersRequestDTO.model";
import { WorkOrderRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderRequestDTO.model";
import { WoSerialNumbersRequestDTO } from "src/sm_client/app/common/dataservice/dto/woSerialNumbersRequestDTO.model";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class ChIdentificationService {
    constructor(private angularDataService: AngularDataService){

    }

    saveChIdentification ( request: ChCreateAndUpdateRequestDTO ) {
        return this.angularDataService.saveChIdentification( request ).pipe(map(response => response.body));
    }

    getCustomerData ( request: CustomerRequestDTO ) {
        return this.angularDataService.getCustomerData( request ).pipe(map(response => response.body));
    }

    reassignCh ( request: ReassignChRequestDTO ) {
        return this.angularDataService.reassignCh( request ).pipe(map(response => response.body));
    }

    getChRecord ( request: ChRecordGetRequestDTO ) {
        return this.angularDataService.getChRecord( request ).pipe(map(response => response.body));
    }

    validatePO ( params: PartNumberRequestDTO ) {
        return this.angularDataService.validatePO( params ).pipe(map(response => response.body));
    }

    getPartDetail ( params: ValidatePartRequestDTO ) {
        return this.angularDataService.getPartDetail( params ).pipe(map(response => response.body));
    }

    getWorkOrder ( params: WorkOrderRequestDTO ) {
        return this.angularDataService.getWorkOrder( params ).pipe(map(response => response.body));
    }

    getItemMasterList ( params: GetItemMasterQueryRequestDTO ) {
        return this.angularDataService.getItemMasterList( params ).pipe(map(response => response.body));
    }

    getItemMaster(params: ItemMasterRequestDTO) {
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }

    getWoSerialNumbers ( params: WoSerialNumbersRequestDTO ) {
        return this.angularDataService.getWoSerialNumbers( params ).pipe(map(response => response.body));
    }

    findAssignee ( params: FindAssigneeRequestDTO ) {
        return this.angularDataService.findAssigneeList( params );
    }

    getSupplierList ( params: SrCategoryListRequestDTO ) {
        return this.angularDataService.getSupplierList( params ).pipe(map(response => response.body));
    }

    validateSupplier ( params: SupplierNameRequestDTO ) {
        return this.angularDataService.getSupplierName( params ).pipe(map(response => response.body));
    }
    getReceiverTracebility ( params: GetReceiverTracebilityRequestDTO ) {
        return this.angularDataService.getReceiverTracebility( params ).pipe(map(response => response.body));
    }

    autoAllocateReceiverTracebility ( params: GetReceiverTracebilityRequestDTO ) {
        return this.angularDataService.autoAllocateReceiverTracebility( params ).pipe(map(response => response.body));
    }

    getAllCustomElements ( params: CustomElementGetRequestDTO ) {
        return this.angularDataService.getAllCustomElements( params ).pipe(map(response => response.body));
    }

    getChSerialProduct(params: ChSerialProductDTO) {
        return this.angularDataService.getChSerialProduct(params).pipe(map(response => response.body));
    }

    getSupplierDefaultContacts(params: SupplierDefaultContactRequestDTO) {
        return this.angularDataService.getSupplierDefaultContacts(params).pipe(map(response => response.body));
    }

    validateSerialNumbers(request: ValidateSerialNumbersRequestDTO) {
        return this.angularDataService.validateSerialNumbers(request).pipe(map(result => result.body));
    }

    getSerialNumberRange(request: SerialNumberRangeRequestDTO) {
        return this.angularDataService.getSerialNumberRange(request).pipe(map(result => result.body));
    }

    getCustomerTypeList(params: BaseRequestDTO) {
        return this.angularDataService.getCustomerTypeList(params).pipe(map(response => response.body));
    }

    getFracasIdentifierList(params: BaseRequestDTO) {
        return this.angularDataService.getFracasIdentifierList(params).pipe(map(response => response.body));
    }

    getSourceCodeList(params : SourceCodeListRequestDTO) {
        return this.angularDataService.getSourceCodeList(params).pipe(map(response => response.body));
    }

    getAssociatedReceiversGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'receiverNum',
                "dataType":  'string',
                "caption":   lang["RECEIVER_NUM"],
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "dataType":  'string',
                "caption":   lang["PO_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'releaseNum',
                "dataType":  'number',
                "caption":   lang["RELEASE_NUM"],
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "dataType":  'number',
                "caption":   lang["LINE_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'wdsProject',
                "dataType":  'string',
                "caption":   lang["PROJECT"],
            },
            {
                "alignment": 'center',
                "dataField": 'supplier',
                "dataType":  'string',
                "caption":   lang["SUPPLIER"],
            },
            {
                "alignment": 'center',
                "dataField": 'inspBy',
                "dataType":  'string',
                "caption":   lang["INSPECTED_BY"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateRec',
                "dataType":  'string',
                "caption":   lang["DATE_RECEIVED"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateInsp',
                "dataType":  'string',
                "caption":   lang["DATE_INSPECTED"],
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'string',
                "caption":   lang["DUE_DATE"],
            },
            {
                "alignment": 'center',
                "dataField": 'dateCompleted',
                "dataType":  'string',
                "caption":   lang["DATE_COMPLETED"],
            },
            {
                "alignment": 'center',
                "dataField": 'lotQty',
                "dataType":  'number',
                "caption":   lang["LOT_QUANTITY"],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang["BUSINESS_UNIT"],
            },
        ];
        return columns;
    }

    getAssociatedWoGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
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
                "dataType":     'date',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'jobdate',
                "caption":      lang["JOBDATE"],
                "dataType":     'date',
                "width":        '100',
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'schCompleteDate',
                "caption":      lang["SCH_COMPLETE_DATE"],
                "dataType":     'date',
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

    getTraceBySerialGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                // "dataType":     'string',
                "caption":      lang["SERIAL_NUMBER"],
                "allowEditing": false
            }
        ];
        return columns;
    }

    getTraceByLotGridColumns ( lang: Map<string, string>, isTraceBySerial: boolean ): TipGridColumn[] {
        let columns: TipGridColumn[] = [

            {
                "alignment":    'center',
                "dataField":    'serialNumber',
                "dataType":     'string',
                "caption":      lang["SERIAL_NUMBER"],
                "visible":      isTraceBySerial,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "dataType":     'string',
                "caption":      lang["LOT_CODE"],
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "dataType":     'string',
                "caption":      lang["HEAT_CODE"],
                "allowEditing": true
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "dataType":     'string',
                "caption":      lang["DATE_CODE"],
                "allowEditing": true
            },
            {
                "alignment":       'center',
                "dataField":       'quantity',
                "caption":         lang["QUANTITY"],
                "validationRules": [ { "type": "required", "message": 'Quantity can not be empty' } ],
                "dataType":        'number',
                "allowEditing":    !isTraceBySerial
            },
        ];
        return columns;
    }

    getSupplierListGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'supplierNumber',
                "dataType":  'string',
                "caption":   lang["NUMBER"],
            },
            {
                "alignment": 'center',
                "dataField": 'vName',
                "dataType":  'string',
                "caption":   lang["NAME"],
            },
            {
                "alignment": 'center',
                "dataField": 'subtierType',
                "dataType":  'string',
                "caption":   lang["SM_SUPPLIER_TYPE"],
            },
            {
                "alignment": 'center',
                "dataField": 'vStatus',
                "dataType":  'string',
                "caption":   lang["MRP_STATUS"],
            },
            {
                "alignment": 'center',
                "dataField": 'parentVNumber',
                "dataType":  'string',
                "caption":   lang["PARENT_SUPPLIER_ID"],
            },
            {
                "alignment": 'center',
                "dataField": 'toolMfgOnly',
                "dataType":  'string',
                "caption":   lang["SUPPLIER_LIMITED_TO_TOOL_MANUFACTURING_ONLY"],
            },
            {
                "alignment": 'center',
                "dataField": 'issuingAgencyCode',
                "dataType":  'string',
                "caption":   lang["ISSUING_AGENCY_CODE"],
            },
            {
                "alignment": 'center',
                "dataField": 'enterprizeIdentifier',
                "dataType":  'string',
                "caption":   lang["ENTERPRISE_IDENTIFIER"],
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "dataType":  'string',
                "caption":   lang["BUSINESS_UNIT"],
            },
        ];

        return columns;
    }

    getTraceGridColumnsRI ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "dataType":  'number',
                "caption":   lang["QUANTITY"],
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "dataType":  'string',
                "caption":   lang["LOT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'heatCode',
                "dataType":  'string',
                "caption":   lang["HEAT_CODE"],
                "width":     110
            },
            {
                "alignment": 'center',
                "dataField": 'dateCode',
                "dataType":  'string',
                "caption":   lang["DATE_CODE"],
                "width":     110
            }

        ];
        return columns;
    }

    getTraceGridColumnsWO ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            // {
            //     alignment: 'center',
            //     dataField: 'quantity',
            //     caption: lang["QUANTITY"],
            //     width: 80
            // },
            {
                "alignment": 'center',
                "dataField": 'serialnum',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"],
                "width":     110
            },
            // {
            //     alignment: 'center',
            //     dataField: 'lotCode',
            //     caption: lang["LOT_CODE"],
            //     width: 110
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'heatCode',
            //     caption: lang["HEAT_CODE"],
            //     width: 110
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'dateCode',
            //     caption: lang["DATE_CODE"],
            //     width: 110
            // }

        ];
        return columns;
    }

    // getAssignGridColumnsWO(lang){
    //     let columns = [
    //         {
    //             alignment: 'center',
    //             dataField: 'quantity',
    //             caption: lang["QUANTITY"],
    //             width: 80
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'serialNumber',
    //             caption: lang["SERIAL_NUMBER"],
    //             width: 110
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'lotCode',
    //             caption: lang["LOT_CODE"],
    //             width: 110
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'heatCode',
    //             caption: lang["HEAT_CODE"],
    //             width: 110
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'traceCode',
    //             caption: lang["TRACE_CODE"],
    //             width: 110
    //         },
    //         {
    //             alignment: 'center',
    //             dataField: 'dateCode',
    //             caption: lang["DATE_CODE"],
    //             width: 110
    //         }
    //     ];
    //     return columns;
    // }

    getSelectChLetterGridColumns ( lang: Map<string, string> ): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'chLetter',
                "dataType":  'string',
                "caption":   lang["CH_LETTER"],
                "width":     80
            },
            {
                "alignment": 'center',
                "dataField": 'lineQty',
                "dataType":  'number',
                "caption":   lang["QUANTITY"],
                "width":     110
            },
        ];
        return columns;
    }

}