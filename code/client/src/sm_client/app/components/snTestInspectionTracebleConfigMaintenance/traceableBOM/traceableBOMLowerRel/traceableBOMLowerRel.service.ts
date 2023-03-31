import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipGridColumn } from "../../../tipBasicComponents/grid/grid.types";


@Injectable({
    providedIn: 'root'
})
export class TraceableBOMLowerRelService {

    constructor(private angularDataService: AngularDataService) {}


    getTraceableBOMLowerRelGridColumns(lang) {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'llPartNumber',
                "caption":   lang.PART_NUMBER,
                "editCellTemplate": 'partNumberEditTemplate',
                "cellTemplate": "partNumberViewTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'llPnRev',
                "caption":   lang.DESIGN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'llOrder',
                "caption":   lang.DISPLAY_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "caption":      lang.DESCRIPTION,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataType":  'number',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataType":  'number',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'externallyManaged',
                "caption":      lang.EXTERNALLY_MANAGED,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'partCriticalityCode',
                "caption":      lang.PART_CRITICALITY_CODE,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'llCustCode',
                "caption":   lang.CUSTOMER_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'llRefDesignator',
                "caption":   lang.REFERENCE_DESIGNATOR
            },
            {
                "alignment": 'center',
                "dataField": 'llQuantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'llQtyType',
                "caption":   lang.QUANTITY_TYPE
            },
            {
                "alignment":    'center',
                "dataField":    'traceBySerialNumber',
                "caption":      lang.TRACE_BY_SERIAL_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'traceByLotCode',
                "caption":      lang.TRACE_BY_LOT_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'traceByDateCode',
                "caption":      lang.TRACE_BY_DATE_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'traceByReceiverNumber',
                "caption":      lang.TRACE_BY_RECEIVER_NUMBER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'traceByHeatCode',
                "caption":      lang.TRACE_BY_HEAT_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'traceByTraceCode',
                "caption":      lang.TRACE_BY_TRACE_CODE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'traceByWorkOrder',
                "caption":      lang.TRACE_BY_WORK_ORDER,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'traceByUid',
                "caption":      lang.TRACE_BY_UID,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentFindNumber',
                "caption":   lang.COMPONENT_FIND_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentLnNumber',
                "caption":   lang.COMPONENT_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentType',
                "caption":   lang.COMPONENT_TYPE
            },
            {
                "alignment":          'center',
                "dataField":          'llComponentRelease',
                "caption":            lang.COMPONENT_RELEASED,
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.llComponentRelease == 'T' || data.llComponentRelease == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue =  value == true ? 'T' : 'F'  ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentReleaseDate',
                "caption":   lang.COMPONENT_RELEASE_DATE,
                "dataType":  'date',
                "format":    'MM/dd/yyyy'
            },
            {
                "alignment": 'center',
                "dataField": 'llComponentBomConfigId',
                "caption":   lang.BOM_CONFIGURATION_ID
            },
            {
                "alignment": 'center',
                "dataField": 'llMakeBuy',
                "caption":   lang.MAKE_OR_BUY
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectStartDate',
                "caption":   lang.COMPONENT_EFFECTIVE_START_DATE,
                "dataType":  'date',
                "format":    'MM/dd/yyyy'
            },
            {
                "alignment": 'center',
                "dataField": 'llEffectEndDate',
                "caption":   lang.COMPONENT_EFFECTIVE_END_DATE,
                "dataType":  'date',
                "format":    'MM/dd/yyyy'
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":   lang.STORED_UID
            },
            {
                "alignment":    'center',
                "dataField":    'traceByShelfLife',
                "caption":      lang.TRACE_BY_SHELF_LIFE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'lifeCycleDuration',
                "caption":      lang.LIFE_CYCLE_DURATION,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'timeControlledItem',
                "caption":      lang.TIME_CONTROLLED_ITEM,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'softwareRequired',
                "caption":      lang.SOFTWARE_REQUIRED,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'softwareType',
                "caption":      lang.SOFTWARE_TYPE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'itemType',
                "caption":      lang.ITEM_TYPE,
                "allowEditing": false
            },
            {
                "alignment": 'center',
                "dataField": 'lineReplaceableUnit',
                "caption":   lang.LINE_REPLACEABLE_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'customerReportable',
                "caption":   lang.CUSTOMER_REPORTABLE
            },
            {
                "alignment": 'center',
                "dataField": 'llPartPlanner',
                "caption":   lang.PART_PLANNER,
              
            },
            {
                "alignment": 'center',
                "dataField": 'phantomNextAssembly',
                "caption":   lang.PHANTOM_NEXT_ASSEMBLY,
                "editCellTemplate": 'partNumberEditTemplate',
                "cellTemplate": "partNumberViewTemplate",
            },
            {
                "alignment": 'center',
                "dataField": 'ecpNumber',
                "caption":   lang.ECP_NUMBER
            },
            {
                "alignment":          'center',
                "dataField":          'traceByInventoryItemNumber',
                "caption":            lang.TRACE_BY_INVENTORY_ITEM_NUMBER,
                "calculateCellValue":  function (data) {
                    let cellvalue = (data.traceByInventoryItemNumber == 'T' || data.traceByInventoryItemNumber == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue":  function (rowData, value, currentRowData)   {
                    var newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment": 'center',
                "dataField": 'cureStepOrder',
                "caption":   lang.CURE_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'cureSubStepOrder',
                "caption":   lang.CURE_SUB_STEP_ORDER
            },
            {
                "alignment":    'center',
                "dataField":    'llSupplyType',
                "caption":      lang.SUPPLY_TYPE,
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "caption":      lang.ORIGINATING_BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT,
                "allowEditing": false,
                "cssClass":     'readonly'
            }
        ];
        return columns;
   }

   getPartData ( params ) {
    return this.angularDataService.getItemMaster( params ).pipe(
        map(response => response.body)
    );
   }


}