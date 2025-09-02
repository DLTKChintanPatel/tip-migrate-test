import { Injectable } from "@angular/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";

@Injectable({
    providedIn: 'root'
})
export class GtMasterViewTransactionService {
    constructor(private angularDataService: AngularDataService) {}

    getListGridColumns(lang): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'gtype',
                "caption":   lang.ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang.ASSET_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'inToolType',
                "caption":   lang.IN_ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'outToolType',
                "caption":   lang.OUT_ASSET_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumStatus',
                "caption":   lang.TRANSACTION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'outDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_CHECKED_OUT
            },
            {
                "alignment": 'center',
                "dataField": 'inDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_CHECKED_IN
            },
            {
                "alignment": 'center',
                "dataField": 'custodian',
                "caption":   lang.CUSTODIAN
            },
            {
                "alignment": 'center',
                "dataField": 'inEmployee',
                "caption":   lang.IN_EMP
            },
            {
                "alignment": 'center',
                "dataField": 'inEmployeeWorkShift',
                "caption":   lang.IN_EMP_WORK_SHIFT
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployee',
                "caption":   lang.OUT_EMP
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeWorkShift',
                "caption":   lang.OUT_EMP_WORK_SHIFT
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployeeSupervisor',
                "caption":   lang.OUT_EMP_SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'lastname',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'outStockRoom',
                "caption":   lang.OUT_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'inStockRoom',
                "caption":   lang.IN_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'outLocation',
                "caption":   lang.OUT_STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'inLocation',
                "caption":   lang.IN_STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'datetime',
                "caption":   lang.DATE_OF_EXPECTED_RETURN
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'parentToolNum',
                "caption":   lang.PARENT_TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'vNumber',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'vName',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'inPrimaryLocContact',
                "caption":   lang.IN_PRIMARY_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inSecondaryLocContact',
                "caption":   lang.IN_SECONDARY_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inAlternateLocContact',
                "caption":   lang.IN_ALTERNATE_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inPrimaryGtLocContact',
                "caption":   lang.IN_PRIMARY_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inSecondaryGtLocContact',
                "caption":   lang.IN_SECONDARY_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'inAlternateGtLocContact',
                "caption":   lang.IN_ALTERNATE_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outPrimaryLocContact',
                "caption":   lang.OUT_PRIMARY_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outSecondaryLocContact',
                "caption":   lang.OUT_SECONDARY_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outAlternateLocContact',
                "caption":   lang.OUT_ALTERNATE_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outPrimaryGtLocContact',
                "caption":   lang.OUT_PRIMARY_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outSecondaryGtLocContact',
                "caption":   lang.OUT_SECONDARY_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'outAlternateGtLocContact',
                "caption":   lang.OUT_ALTERNATE_STOCK_ROOM_LOC_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'customerName',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'owningContract',
                "caption":   lang.OWNING_CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDoc',
                "caption":   lang.AUTHORIZING_DOCUMENT_NO
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDate',
                "dataType":  'date',
                "caption":   lang.DATE_OF_AUTHORIZING_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'contractDate',
                "dataType":  'date',
                "caption":   lang.DATE_CONTRACT_POSTED
            },
            {
                "alignment": 'center',
                "dataField": 'receivingDocument',
                "caption":   lang.RECEIVING_DOCUMENT
            }
        ];
        return columns;
    }
}