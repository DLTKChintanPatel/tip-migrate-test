'use strict';
import { Injectable } from "@angular/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { ConfigHistReportRequestDTO } from "src/sm_client/app/common/dataservice/dto/configHistReportRequestDTO.model";
import { QueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/queryRequestDTO.model";
import { TcCompletionApprovalRecordsRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcCompletionApprovalRecordsRequestDTO.model";
import { TcListRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcListRequestDTO.model";
import { TcLowerLevelListsForMassCompleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcLowerLevelListsForMassCompleteRequestDTO.model";
import { TcMassApproveRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcMassApproveRequestDTO.model";
import { TcMassCompleteRequestDTO } from "src/sm_client/app/common/dataservice/dto/tcMassCompleteRequestDTO.model";
import { TraceableConfigurationSetupRequestDTO } from "src/sm_client/app/common/dataservice/dto/traceableConfigurationSetupRequestDTO.model";
import { TipGridColumn } from "src/sm_client/app/components/tipBasicComponents/grid/grid.types";
import { RecordLockingRequestDTO } from "src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model";
import { Observable } from "rxjs";
import { TcLowerLevelListsForMassCompleteResponseDTO } from "src/sm_client/app/common/dataservice/dto/tcLowerLevelListsForMassCompleteResponseDTO.model";
@Injectable({
    providedIn: 'root' 
})
export class DocumentViewerQueryService {
    
    constructor ( public angularDataService: AngularDataService ) {}

    getTcSetup ( params: TraceableConfigurationSetupRequestDTO ) {
       return this.angularDataService.getTcSetup(params).pipe(map(response => response.body));
    }

    getTraceableConfigList ( params: TcListRequestDTO ) {
        return this.angularDataService.getTraceableConfigList(params).pipe(map(response => response.body));
    }

    queryTraceableList ( params: QueryRequestDTO ) {
        return this.angularDataService.queryTraceableList(params).pipe(map(response => response.body));
    }

    getValidationResultForUpplorLevel (params: ConfigHistReportRequestDTO ) {
       return this.angularDataService.getValidationResultForUpplorLevel(params).pipe(map(response => response.body));
    }

    getTcListGridColumns ( lang: Map<string, string> ) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'tcListGrid1',
                "alignment": 'center',
                "dataField": 'ulSerialNumber',
                "caption":  lang['UPPER_LEVEL_SERIAL_NUMBER']
            },
            {
				"id":	'tcListGrid2',
                "alignment": 'center',
                "dataField": 'ulLotCode',
                "caption":  lang['LOT_CODE']
            },
            {
				"id":	'tcListGrid3',
                "alignment": 'center',
                "dataField": 'ulOperation',
                "caption":  lang['OPERATION_CODE']
            },
            {
				"id":	'tcListGrid4',
                "alignment":          'center',
                "dataField":          'isConfigComplete',
                "dataType":           "boolean",
                "caption":           lang['CONFIGURATION_COMPLETE'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.isConfigComplete == 'T' || data.isConfigComplete == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                },
            },
            {
                "alignment":          'center',
                "dataField":          'deviceApproved',
                "dataType":           "boolean",
                "caption":           lang['DEVICE_APPROVED'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.deviceApproved == 'T' || data.deviceApproved == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                },
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'dateModified',
                "caption":  lang['DATE_REVISED']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":  lang['REVISED_BY']
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartNumber',
                "caption":  lang['UPPER_LEVEL_PART_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'partDescription',
                "caption":  lang['DESCRIPTION']
            },
            {
                "alignment": 'center',
                "dataField": 'partCriticality',
                "caption":  lang['PART_CRITICALITY_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartRev',
                "caption":  lang['PART_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":  lang['UPPER_LEVEL_WORK_ORDER']
            },
            {
                "alignment": 'center',
                "dataField": 'ulReceiverNumber',
                "caption":  lang['UPPER_LEVEL_RECEIVER_NUMBER']
            },
            {
                "alignment":          'center',
                "dataType":           "boolean",
                "dataField":          'externallyManaged',
                "caption":           lang['EXTERNALLY_MANAGED'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.externallyManaged == 'T' || data.externallyManaged == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                },
            },
            {
                "alignment": 'center',
                "dataField": 'customerSerialNumber',
                "caption":  lang['CUSTOMER_SERIAL_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'ulRev',
                "caption":  lang['CONFIGURATION_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'ulQuantity',
                "caption":  lang['QUANTITY']
            },
            {
                "alignment": 'center',
                "dataField": 'ulDateCode',
                "dataType":  'date',
                "caption":  lang['DATE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'ulHeatCode',
                "caption":  lang['HEAT_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'ulTraceCode',
                "caption":  lang['TRACE_CODE']
            },
            {
                "alignment": 'center',
                "dataType":  "date",
                "dataField": 'configEffDate',
                "caption":  lang['DATE_CONFIGURATION_EFFECTIVE']
            },
            {
                "alignment": 'center',
                "dataField": 'storedUid',
                "caption":  lang['STORED_UID']
            },
            {
                "alignment": 'center',
                "dataField": 'concatenatedUid',
                "caption":  lang['CONCATENATED_UID']
            },
            {
                "alignment": 'center',
                "dataField": 'drawingRev',
                "caption":  lang['DRAWING_REVISION']
            },
            {
                "alignment": 'center',
                "dataField": 'drawingNumber',
                "caption":  lang['DRAWING_NUMBER']
            },
            {
                "alignment": 'center',
                "dataField": 'systemVersion',
                "caption":  lang['SYSTEM_VERSION']
            },
            {
                "alignment": 'center',
                "dataField": 'systemRevision',
                "caption":  lang['SYSTEM_REVISION']
            },
            {
                "alignment":          'center',
                "dataType":           "boolean",
                "dataField":          'lineReplaceableUnit',
                "caption":           lang['LINE_REPLACEMENT_UNIT'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.lineReplaceableUnit == 'T' || data.lineReplaceableUnit == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                },
            },
            {
                "alignment":          'center',
                "dataType":           "boolean",
                "dataField":          'customerReportable',
                "caption":           lang['CUSTOMER_REPORTABLE'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.customerReportable == 'T' || data.customerReportable == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                },
            },
            {
                "alignment": 'center',
                "dataField": 'ulPartPlanner',
                "caption":  lang['PART_PLANNER']
            },
            {
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":  lang['UPPER_LEVEL_INVENTORY_ITEM_NUMBER']
            }
        ];
        return columns;
    }

    getTcCompletionApprovalGridColumns(lang: Map<string, string>, self ) {
        let columns: Array<TipGridColumn> = [
            {
				"id":	'tcListGrid5',
                "alignment": 'center',
                "dataField": 'ulSerialNumber',
                "caption":  lang['SERIAL_NUMBER']
            },
            {
				"id":	'tcListGrid6',
                "alignment": 'center',
                "dataField": 'ulLotCode',
                "caption":  lang['LOT_CODE']
            },
            {
				"id":	'tcListGrid7',
                "alignment": 'center',
                "dataField": 'inventoryItemNumber',
                "caption":  lang['INVENTORY_ITEM_NUMBER']
            },
            {
				"id":	'tcListGrid8',
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":  lang['WORK_ORDER']
            },
            {
				"id":	'tcListGrid9',
                "alignment":    'center',
                "dataField":    'ulPartNumber',
                "caption":     lang['PART_NUMBER'],
                "cellTemplate": "partNumberViewTemplate"
                
            },
            {
				"id":	'tcListGrid10',
                "alignment":          'center',
                "dataField":          'isConfigComplete',
                "dataType":           "boolean",
                "caption":           lang['CONFIGURATION_COMPLETE'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.isConfigComplete == 'T' || data.isConfigComplete == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                },
            },
            {
                "alignment":          'center',
                "dataField":          'deviceApproved',
                "dataType":           "boolean",
                "caption":           lang['DEVICE_APPROVED'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data.deviceApproved == 'T' || data.deviceApproved == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                },
            },
            {
                "alignment": 'center',
                "dataField": 'passFail',
                "caption":  lang['PASS_FAIL']
            }
        ];
        return columns;
    }

    getTcCompletionApprovalRecords (params: TcCompletionApprovalRecordsRequestDTO) {
       return this.angularDataService.getTcCompletionApprovalRecords(params).pipe(map(response => response.body));
    }

    massApproveTc (params: TcMassApproveRequestDTO) {
       return this.angularDataService.massApproveTc(params).pipe(map(response => response.body));
    }

    massCompleteTc (params: TcMassCompleteRequestDTO) {
       return this.angularDataService.massCompleteTc(params).pipe(map(response => response.body));
    }

    getLowerLevelListByUlsnList (params: TcLowerLevelListsForMassCompleteRequestDTO ): Observable<TcLowerLevelListsForMassCompleteResponseDTO> {
       return this.angularDataService.getLowerLevelListByUlsnList(params).pipe(map(response => response.body));
    }

    recordLockStatus(params: RecordLockingRequestDTO){
        return this.angularDataService.recordLockStatus(params).pipe(map(response => response.body));
    }

}

