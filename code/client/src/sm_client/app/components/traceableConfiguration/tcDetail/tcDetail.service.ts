// LINT_TAG 23E5790D469ABE7CC591ADB27F7C4B769B7AF11A0C0B9E6664FCDECA41B60311
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TcCreateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tcCreateResponseDTO.model';
import { SfeFindWorkOrderListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeFindWorkOrderRequestDTO.model';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import { ApproveDeviceApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/approveDeviceApprovalRequestDTO.model';
import { DeviceApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deviceApprovalRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { UpdateDrillDownOperationsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateDrillDownOperationsRequestDTO.model';
import { OperationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model';
import { dateToFrmtDate, dateToFrmtDateDetailed } from 'src/sm_client/app/utils/dateUtils';
import { showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { IpInspectResultComponent } from '../../ipInspect/ipInspectResult/ipInspectResult.component';
import { TipQaUiElement } from '../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { EditorPreparingEvent, RowUpdatingEvent } from 'devextreme/ui/data_grid';
import { TcDetail } from './tcDetail.component';
import { WorkOrderQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model';
import { Observable } from 'rxjs';
import { TcFilterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcFilterRequestDTO.model';
import { TcFilterResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tcFilterResponseDTO.model';
import { ShopFloorExecutionComponent } from '../../shopFloorExecution/shopFloorExecution.component';
import { TcLowerLevel } from '../../shopFloorExecution/shopFloorExecution.types';
import { TraceableConfigurationPickListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableConfigurationPickListRequestDTO.model';
import { TcFilterItemResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tcFilterItemResponseDTO.model';
import { SfeWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/sfeWorkOrderDTO.model';
import { TipBooleanType } from 'src/sm_client/app/types/tipBasicTypes';
import { UlLlDupCheckResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ulLlDupCheckResponseDTO.model';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import moment from 'moment';

type TcComponent = TcDetail | ShopFloorExecutionComponent;

@Injectable({
    providedIn: 'root' 
})
export class TcDetailService {
    isPopulating: any;
    nextId: any;
    waitForAutoPopulatedData: any;
    constructor (public angularDataService: AngularDataService ) {
    }

    filterTraceableConfiguration(params: TcFilterRequestDTO): Observable<TcFilterResponseDTO> {
       return this.angularDataService.filterTraceableConfiguration(params).pipe(map(response => response.body));
    }

    getSnSetup () {
        return this.angularDataService.getSnSetup().pipe(map(response => response.body));
    }

    getTraceableConfig ( params ) {
       
        return this.angularDataService.getTraceableConfig(params).pipe(map(response => response.body));
    }

    getTraceableDrillDownData( params ) {
       
        return this.angularDataService.getTraceableDrillDownData(params).pipe(map(response => response.body));
    }

    getDrillUpTraceableConfig ( params ) {
       
        return this.angularDataService.getDrillUpTraceableConfig(params).pipe(map(response => response.body));
    }

    getTcLowerLevelAudit ( params ) {
       
        return this.angularDataService.getTcLowerLevelAudit(params).pipe(map(response => response.body));
    }

    getTcUpperLevelAudit ( params ) {
       
        return this.angularDataService.getTcUpperLevelAudit(params).pipe(map(response => response.body));
    }

    getTcLowerAudit ( params ) {
       
        return this.angularDataService.getTcLowerAudit(params).pipe(map(response => response.body));
    }

    getMemoText ( request ) {
       
        return this.angularDataService.getMemo(request).pipe(map(response => response.body));
    }

    getTcManageIndentureList ( request ) {
       
        return this.angularDataService.getTcManageIndentureList(request).pipe(map(response => response.body));
    }

    getPartData ( params ) {
       
        return this.angularDataService.getItemMaster(params).pipe(map(response => response.body));
    }

    updateSnUpperLevel ( params ) {
     
       return this.angularDataService.updateSnUpperLevel(params).pipe(map(response => response.body));
    }

    updateTcLowerLevel ( params ) {
       
        return this.angularDataService.updateTcLowerLevel(params).pipe(map(response => response.body));
    }

    completeTraceableConfigureation ( params ) {
      
       return this.angularDataService.completeTraceableConfigureation(params).pipe(map(response => response.body));
    }

    checkLowerLevelRowInputs ( qryParms: TraceableConfigurationPickListRequestDTO ) {
         $log.info('checkLowerLevelRowInputs()', qryParms);
      
        return this.angularDataService.checkLowerLevelRowInputs(qryParms).pipe(map(response => response.body));
    }

    checkTcLlDups ( qryParms ) {
        $log.info( 'checkTcLlDups()', qryParms );
       
        return this.angularDataService.checkTcLlDups(qryParms).pipe(map(response => response.body));
    }

    validateLowerLevel ( qryParms ) {
        $log.info( 'validateLowerLevel()', qryParms );
     
       return this.angularDataService.validateLowerLevel(qryParms).pipe(map(response => response.body));
    }

    findSerialAssignList(request) {
     
        return this.angularDataService.findSerialAssignList(request);
    }

    deleteTcRecord(request) {
      
        return this.angularDataService.deleteTcRecord(request).pipe(map(response => response.body));
    }

    getWorkOrder ( params ) {
      
        return this.angularDataService.getWorkOrder(params).pipe(map(response => response.body));
    }

    getAllCustomElements(params) {
      
        return this.angularDataService.getAllCustomElements(params).pipe(map(response => response.body));
    }

    updateRecordsToElementsRelation(params) {
       
        return this.angularDataService.updateRecordsToElementsRelation(params).pipe(map(response => response.body));
    }

    saveCustomElementDataForTraceableConfig(params) {
      
       return this.angularDataService.saveCustomElementDataForTraceableConfig(params).pipe(map(response => response.body));
    }

    getSavedCustomElementDataForTraceableConfig(params) {
      
        return this.angularDataService.getSavedCustomElementDataForTraceableConfig(params).pipe(map(response => response.body));
    }
    getItemMaster(params, hideLoadPanel: boolean){
        return this.angularDataService.getItemMaster(params, hideLoadPanel).pipe(map(response => response.body));
    }


    getapproveDeviceApproval(params: ApproveDeviceApprovalRequestDTO){
        return this.angularDataService.getapproveDeviceApproval(params).pipe(map(response => response.body));
    }

    getCheckDeviceApproval(params: DeviceApprovalRequestDTO){
        return this.angularDataService.getCheckDeviceApproval(params).pipe(map(response => response.body));
    }

    getSnPwAdmin(params: pwAdminRequestDTO){
        return this.angularDataService.getSnPwAdmin(params).pipe(map(response => response.body));
    }

    recordLockStatus(params: RecordLockingRequestDTO){
        return this.angularDataService.recordLockStatus(params).pipe(map(response => response.body));
    }

    updateDrillDownOperations(params: UpdateDrillDownOperationsRequestDTO){
        return this.angularDataService.updateDrillDownOperations(params).pipe(map(response => response.body));
    }

    getOperation(params: OperationCodeRequestDTO){
        return this.angularDataService.getOperation(params).pipe(map(response => response.body));
    }

    lockRecord(params: RecordLockingRequestDTO){
        return this.angularDataService.lockRecord(params).pipe(map(response => response.body));
    }

    updateRecordLockWithNewSession(params: RecordLockingRequestDTO){
        return this.angularDataService.updateRecordLockWithNewSession(params).pipe(map(response => response.body));
    }

    filterAllowRevDifferenceColumnBasedOnSnParms(columns: Array<TipGridColumn>, domain?:any): Array<TipGridColumn> {
        columns = columns.filter((column) => {
            if (column["dataField"] === "allowRevDifference" && !(domain.snSetup && domain.snSetup.activateRevDiffCheck == 'T')) {
                return false; // Exclude this column
            }
            return true; // Include this column
        });
        return columns;
    }


    getLowerLevelGridColumns ( lang: Map<string, string>, userCanEdit?:any, domain?:any, isMassDataEntry?:any ) {
        $log.info( "getLowerLevelGridColumns: ", userCanEdit );
        let massDataEntryActivation = isMassDataEntry ? true : false;
        let businessUnitObj = this.angularDataService.getUser().getUserData().businessUnitObj;
        let serialNumberLookup = {
            "dataSource":    null,
            "allowClearing": true
        };
        let lotCodeLookup = {
            "dataSource":    null,
            "allowClearing": true
        };
        let dateCodeLookup = {
            "dataSource":    null,
            "allowClearing": true
        };
        let heatCodeLookup = {
            "dataSource":    null,
            "allowClearing": true
        };
        let columns: Array<TipGridColumn> = [
            {
				"id":	'tcDetailGrid1',
                "alignment":    'center',
                "dataField":    'ulSerialNumber',
                "allowEditing": false,
                "visible":      massDataEntryActivation,
                "caption":      lang['UPPER_LEVEL_SERIAL_NUMBER'],
            },
            {
				"id":	'tcDetailGrid2',
                "alignment":    'center',
                "dataField":    'llSerialNumber',
                "allowEditing": userCanEdit,
                "caption":      lang['LOWER_LEVEL_SERIAL_NUMBER'],
                "lookup":       businessUnitObj.usePickListCreateConfig == 'T' ? serialNumberLookup : undefined,
            },
            {
				"id":	'tcDetailGrid3',
                "alignment":    'center',
                "dataField":    'llPartNumber',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowLowerConfigInsert == 'T',
                "caption":      lang['LOWER_LEVEL_PART_NUMBER'],
                "calculateCellValue": function ( data ) {
                    return data?.llPartNumber?.toUpperCase();
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    this.defaultSetCellValue( rowData, value.toUpperCase(), currentRowData );
                },

                "editCellTemplate": 'llPartNumberEditTemplate',
                "cellTemplate": "llPartNumberViewTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['DESCRIPTION']
            },
            {
                "alignment":    'center',
                "dataType":     'number',
                "dataField":    'stepOrder',
                "allowEditing": userCanEdit,
                "visible":      true,
                "caption":      lang['STEP_ORDER']
            },
            {
                "alignment":    'center',
                "dataType":     'number',
                "dataField":    'stepOrderSub',
                "allowEditing": userCanEdit,
                "visible":      true,
                "caption":      lang['SUB_STEP_ORDER']
            },
            {
                "alignment":    'center',
                "dataField":    'partCriticality',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['PART_CRITICALITY_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'llDesignRevision',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowEditDesignRev == 'T',
                "caption":      lang['LOWER_LEVEL_DESIGN_REVISION']
            },
            {
                "alignment":    'center',
                "dataField":    'llPartRevision',
                "allowEditing": userCanEdit,
                "caption":      lang['LOWER_LEVEL_BUILD_REVISION']
            },
            {
                "alignment":          'center',
                "dataField":          'allowRevDifference',
                "allowEditing":       userCanEdit && domain.snPwadmin &&  domain.snPwadmin.allowEditRevDiffInConfig == 'T',
                "caption":            lang['ALLOW_REVISION_DIFFERENCE'],
                "visible":            true,
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data?.allowRevDifference == 'T' || data?.allowRevDifference == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'drawingRev',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang['LOWER_LEVEL_DRAWING_REVISION']
            },
            {
                "alignment":    'center',
                "dataField":    'drawingNumber',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang['LOWER_LEVEL_DRAWING_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'llRefDesignator',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang['REFERENCE_DESIGNATOR']
            },
            {
                "alignment":    'center',
                "dataField":    'llOrder',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['DISPLAY_ORDER']
            },
            {
                "alignment":    'center',
                "dataField":    'llQuantity',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "caption":      lang['QUANTITY']
            },
            {
                "alignment":    'center',
                "dataField":    'llQtyType',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang['QUANTITY_TYPE']
            },
            {
                "alignment":    'center',
                "dataField":    'totalQuantity',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['TOTAL_QUANTITY']
            },
            {
                "alignment":    'center',
                "dataField":    'issuedQuantity',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['ISSUED_QUANTITY']
            },
            {
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang['LOT_CODE'] : lang['LOWER_LEVEL_LOT_CODE'],
                "lookup":       businessUnitObj.usePickListCreateConfig == 'T' ? lotCodeLookup : undefined,
            },
            {
                "alignment":    'center',
                "dataField":    'dateCode',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang['DATE_CODE'] : lang['LOWER_LEVEL_DATE_CODE'],
                "lookup":       businessUnitObj.usePickListCreateConfig == 'T' ? dateCodeLookup : undefined,
            },
            {
                "alignment":    'center',
                "dataField":    'receiverNumber',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang['RECEIVER_NUMBER']: lang['LOWER_LEVEL_RECEIVER_NUMBER'],
                "editCellTemplate": 'receiverNumberEditTemplate',
                "cellTemplate": "receiverNumberViewTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'heatCode',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang['HEAT_CODE'] : lang['keys'],
                "lookup":       businessUnitObj.referentialTraceability == 'T' ? heatCodeLookup : undefined,
            },
            {
                "alignment":    'center',
                "dataField":    'traceCode',
                "allowEditing": userCanEdit,
                "caption":      !massDataEntryActivation ? lang['TRACE_CODE'] : lang['LOWER_LEVEL_TRACE_CODE'],
                "editCellTemplate": 'traceCodeEditTemplate',
                "cellTemplate": "traceCodeViewTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": userCanEdit,
                "caption":      lang['LOWER_LEVEL_WORK_ORDER'],
                "editCellTemplate": 'workOrderEditTemplate',
                "cellTemplate": "workOrderViewTemplate",
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang['TRACE_BY_SERIAL_NUMBER'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data?.traceBySerialNumber == 'T' || data?.traceBySerialNumber == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByLotCode',
                "dataType":           'boolean',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang['TRACE_BY_LOT_CODE'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data?.traceByLotCode == 'T' ||  data?.traceByLotCode == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByDateCode',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang['TRACE_BY_DATE_CODE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.traceByDateCode == 'T' ||  data?.traceByDateCode == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByReceiverNumber',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang['TRACE_BY_RECEIVER_NUMBER'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.traceByReceiverNumber == 'T' ||  data?.traceByReceiverNumber == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByHeatCode',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang['TRACE_BY_HEAT_CODE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.traceByHeatCode == 'T' ||  data?.traceByHeatCode == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByTraceCode',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang['TRACE_BY_TRACE_CODE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.traceByTraceCode == 'T' ||  data?.traceByTraceCode == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByWorkOrder',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang['TRACE_BY_WORK_ORDER'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.traceByWorkOrder == 'T' ||  data?.traceByWorkOrder == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByUid',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang['TRACE_BY_UID'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.traceByUid == 'T' ||  data?.traceByUid == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByShelfLife',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "visible":            !massDataEntryActivation,
                "caption":            lang['TRACE_BY_SHELF_LIFE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = ( data?.traceByShelfLife == 'T' ||  data?.traceByShelfLife == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue":  function ( rowData, value, currentRowData) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'traceByInventoryItemNumber',
                "dataType":           'boolean',
                "allowEditing":       userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeTraceMethod == 'T',
                "caption":            lang['TRACE_BY_INVENTORY_ITEM_NUMBER'],
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.traceByInventoryItemNumber == 'T' ||  data?.traceByInventoryItemNumber == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = (value == true || value == 'T') ? 'T' : 'F';
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'llUlsn',
                "allowEditing": false,
                "visible":      massDataEntryActivation,
                "caption":      lang['LL_ULSN //MDA']
            },
            {
                "alignment":    'center',
                "dataField":    'llsn',
                "allowEditing": false,
                "visible":      massDataEntryActivation,
                "caption":      lang['LLSN //MDA']
            },
            {
                "alignment":          'center',
                "dataField":          'softwareRequired',
                "allowEditing":       false,
                "caption":            lang['SOFTWARE_REQUIRED'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.softwareRequired == 'T' ||  data?.softwareRequired == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'softwareType',
                "allowEditing": false,
                "caption":      lang['SOFTWARE_TYPE']
            },
            {
                "alignment":    'center',
                "dataField":    'softwareCscName',
                "allowEditing": userCanEdit,
                "caption":      lang['SOFTWARE_NAME']
            },
            {
                "alignment":    'center',
                "dataField":    'softwareVersion',
                "allowEditing": userCanEdit,
                "caption":      lang['SOFTWARE_VERSION']
            },
            {
                "alignment":    'center',
                "dataField":    'itemType',
                "allowEditing": false,
                "caption":      lang['ITEM_TYPE']
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentFindNumber',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowLowerConfigInsert == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang['COMPONENT_FIND_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentLnNumber',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowLowerConfigInsert == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang['COMPONENT_LINE_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentType',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowLowerConfigInsert == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang['COMPONENT_TYPE']
            },
            {
                "alignment":          'center',
                "dataField":          'llComponentRelease',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang['COMPONENT_RELEASED'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.llComponentRelease == 'T' ||  data?.llComponentRelease == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llComponentReleaseDate',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['COMPONENT_RELEASE_DATE']
            },
            {
                "alignment":    'center',
                "dataField":    'llComponentBomConfigId',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['BOM_CONFIGURATION_ID']
            },
            {
                "alignment":    'center',
                "dataField":    'llMakeBuy',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['MAKE_OR_BUY']
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llEffectStartDate',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['COMPONENT_EFFECTIVE_START_DATE']
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llEffectEndDate',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['COMPONENT_EFFECTIVE_END_DATE']
            },
            {
                "alignment":    'center',
                "dataField":    'storedUid',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['STORED_UID'],
                "editCellTemplate": 'storedUidEditTemplate',
                "cellTemplate": "storedUidViewTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'concatenatedUid',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['CONCATENATED_UID']
            },
            {
                "alignment":    'center',
                "dataField":    'lifeCycleDuration',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['LIFE_CYCLE_DURATION']
            },
            {
                "alignment":          'center',
                "dataField":          'timeControlledItem',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang['TIME_CONTROLLED_ITEM'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.timeControlledItem == 'T' ||  data?.timeControlledItem == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'lineReplaceableUnit',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang['LINE_REPLACEABLE_UNIT'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.lineReplaceableUnit == 'T' ||  data?.lineReplaceableUnit == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":          'center',
                "dataField":          'customerReportable',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang['CUSTOMER_REPORTABLE'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.customerReportable == 'T' ||  data?.customerReportable == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'llCustCode',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang['CUSTOMER_CODE']
            },
            {
                "alignment":    'center',
                "dataField":    'rawUid',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['RAW_UID']
            },
            {
                "alignment":          'center',
                "dataField":          'uidConfirmed',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang['UID_CONFIRMED'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.uidConfirmed == 'T' ||  data?.uidConfirmed == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value,currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['DATE_UID_CONFIRMED']
            },
            {
                "alignment":    'center',
                "dataField":    'whoConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['UID_CONFIRMED_BY']
            },
            {
                "alignment":    'center',
                "dataField":    'buildComment',
                "allowEditing": userCanEdit,
                "visible":      !massDataEntryActivation,
                "caption":      lang['BUILD_COMMENT']
            },
            {
                "alignment":    'center',
                "dataField":    'componentRev',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['COMPONENT_REVISION']
            },
            {
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['REVISED_BY']
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateModified',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['DATE_REVISED']
            },
            {
                "alignment":    'center',
                "dataField":    'qaConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['CONFIRMED']
            },
            {
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateQaConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['DATE_CONFIRMED']
            },
            {
                "alignment":    'center',
                "dataField":    'whoQaConfirmed',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['CONFIRMED_BY']
            },
            {
                "alignment":    'center',
                "dataField":    'supplier',
                "allowEditing": userCanEdit,
                "visible":      !massDataEntryActivation,
                "caption":      lang['SUPPLIER']
            },
            {
                "alignment":          'center',
                "dataField":          'externallyManaged',
                "allowEditing":       false,
                "visible":            !massDataEntryActivation,
                "caption":            lang['EXTERNALLY_MANAGED'],
                "dataType":           'boolean',
                "calculateCellValue": function ( data ) {
                    let cellvalue = (  data?.externallyManaged == 'T' ||  data?.externallyManaged == true ) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function ( rowData, value, currentRowData ) {
                    var newValue = ( value == true ? 'T' : 'F' ) ;
                    this.defaultSetCellValue( rowData, newValue, currentRowData );
                }
            },
            {
                "alignment":    'center',
                "dataField":    'faiNumber',
                "allowEditing": userCanEdit,
                "visible":      !massDataEntryActivation,
                "caption":      lang['FAI_NUMBER']
            },
            {
                "alignment":    'center',
                "dataField":    'llPartPlanner',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['PART_PLANNER']
            },
            {
                "alignment":    'center',
                "dataField":    'phantomNextAssembly',
                "allowEditing": false,
                "visible":      !massDataEntryActivation,
                "caption":      lang['PHANTOM_NEXT_ASSEMBLY']
            },
            {
                "alignment":    'center',
                "dataField":    'ecpNumber',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowChangeNontraceFields == 'T',
                "visible":      !massDataEntryActivation,
                "caption":      lang['ECP_NUMBER']
            },

            {
                "alignment":    'center',
                "dataType":     'date',
                "allowEditing": userCanEdit,
                "dataField":    'shelfLifeExpiration',
                "caption":      lang['SHELF_LIFE_EXPIRATION'],
            },
            {
                "alignment":    'center',
                "dataType":     'datetime',
                "allowEditing": userCanEdit,
                "dataField":    'shelfLifeWipExpiration',
                "caption":      lang['SHELF_LIFE_WIP_EXPIRATION'],
                "setCellValue": function (rowData, value, currentRowData) {
                    let dateObj = new Date(value);
                    let formattedDateTime = moment(dateObj).format("MM/DD/YYYY, hh:mm A");
                    this.defaultSetCellValue(rowData, formattedDateTime, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'ulRev',
                "allowEditing": false,
                "visible":      massDataEntryActivation,
                "caption":      lang['REVISION //MDA']
            },
            {
                "alignment":    'center',
                "dataField":    'container',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowEditDesignRev == 'T',
                "caption":      lang['CONTAINER'],
                "editCellTemplate": 'containerEditTemplate',
                "cellTemplate": "containerViewTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'inventoryItemNumber',
                "allowEditing": userCanEdit && domain.snPwadmin && domain.snPwadmin.allowEditDesignRev == 'T',
                "caption":      lang['INVENTORY_ITEM_NUMBER'],
                "editCellTemplate": 'inventoryItemNumberEditTemplate',
                "cellTemplate": "inventoryItemNumberViewTemplate",
            },
            {
                "alignment":    'center',
                "dataField":    'cureStepOrder',
                "allowEditing": userCanEdit,
                "visible":      true,
                "caption":      lang['CURE_STEP_ORDER']
            },
            {
                "alignment":    'center',
                "dataField":    'cureSubStepOrder',
                "allowEditing": userCanEdit,
                "visible":      true,
                "caption":      lang['CURE_SUB_STEP_ORDER']
            },
            {
                "alignment":    'center',
                "dataField":    'llSupplyType',
                "caption":      lang['SUPPLY_TYPE'],
                "allowEditing": false
            },
            {
                "type":    'buttons',
                "buttons": [ 'edit', 'save', 'cancel' ],
                "name":    'myButtons',
                "visible": false,
                "caption": lang['BUTTONS']
            }
        ];
        columns = this.filterAllowRevDifferenceColumnBasedOnSnParms(columns, domain);
        return columns;
    }

    getTccTop(self?: IpInspectResultComponent): TipQaUiElement[] {
        let tccTopView: TipQaUiElement[] = [
            {
                "id":               "tccOperationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "dataSource":       self.tccData,
                "bindValue":        "operationCode",
                "ngClickEvent":     self.openOperationFind.bind(self)
            },
            {
                "id":               "tccWorkOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "dataSource":       self.tccData,
                "bindValue":        "workOrder",
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSource":       self.tccData,
                "bindValue":        "partNumber",
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "maxlength":      20,
                "bindValue":      "partRevision"
            },
            {
                "id":             "tccSerialNumber",
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "serialNumber"
            }
        ];
        return tccTopView;
    }

    getTccMiddle(self?: IpInspectResultComponent, fromIp?: boolean): TipQaUiElement[] {
        let tccMiddleView: TipQaUiElement[] = [
            {
                "id":             "tccQuantity",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "quantity"
            },
            {
                "id":             "tccLotCode",
                "elementType":    "input",
                "displayLabelID": "LOT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "lotCode"
            },
            {
                "id":             "tccDateCode",
                "elementType":    "input",
                "displayLabelID": "DATE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "dateCode"
            },
            {
                "id":             "tccHeatCode",
                "elementType":    "input",
                "displayLabelID": "HEAT_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "heatCode"
            },
            {
                "id":             "tccTraceCode",
                "elementType":    "input",
                "displayLabelID": "TRACE_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "traceCode"
            },
            {
                "id":             "tccReceiverNum",
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "isVisible":      fromIp ? false : true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "receiverNum"
            }
        ];
        return tccMiddleView;
    }

    getTccBottom(self?: IpInspectResultComponent): TipQaUiElement[] {
        let tccBottomView: TipQaUiElement[] = [
            {
                "id":             "useTraceBom",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_TRACE_BOM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "useTraceBom"
            },
            {
                "id":             "usePickList",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_WO_PICK_LIST",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "usePickList"
            },
            {
                "id":             "ulComments",
                "elementType":    "textarea",
                "displayLabelID": "UPPER_LEVEL_COMMENTS",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSource":     self.tccData,
                "bindValue":      "ulComments"
            }
        ];
        return tccBottomView;
    }

    getUpperLevelGridColumns ( lang: Map<string, string>, substPartRev, displayRStatus = false ) {
        $log.info( "getUpperLevelGridColumns: " );
        let columns: Array<TipGridColumn> = [
            {
				"id":	'tcDetailGrid4',
                "alignment":    'center',
                "dataField":    'ulSerialNumber',
                "allowEditing": false,
                "caption":      lang['UPPER_LEVEL_SERIAL_NUMBER']
            },
            {
				"id":	'tcDetailGrid5',
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": false,
                "caption":      lang['LOT_CODE']
            },
            {
				"id":	'tcDetailGrid6',
                "alignment":    'center',
                "dataField":    'ulOperation',
                "allowEditing": false,
                "caption":      lang['OPERATION_CODE']
            },
            {
				"id":	'tcDetailGrid7',
                "alignment":    'center',
                "dataField":    'isConfigComplete',
                "allowEditing": false,
                "caption":      lang['CONFIGURATION_COMPLETE']
            },
            {
				"id":	'tcDetailGrid8',
                "alignment":    'center',
                "dataField":    'deviceApproved',
                "allowEditing": false,
                "caption":      lang['DEVICE_APPROVED']
            },
            {
				"id":	'tcDetailGrid9',
                "alignment":    'center',
                "dataField":    'dateModified',
                "allowEditing": false,
                "dataType":     'date',
                "caption":      lang['DATE_REVISED']
            },
            {
				"id":	'tcDetailGrid10',
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang['REVISED_BY']
            },
            {
				"id":	'tcDetailGrid11',
                "alignment":    'center',
                "dataField":    'ulPartNumber',
                "allowEditing": false,
                "caption":      lang['UPPER_LEVEL_PART_NUMBER']
            },
            {
				"id":	'tcDetailGrid12',
                "alignment":    'center',
                "dataField":    'partDescription',
                "allowEditing": false,
                "caption":      lang['DESCRIPTION']
            },
            {
				"id":	'tcDetailGrid13',
                "alignment":    'center',
                "dataField":    'partCriticality',
                "allowEditing": false,
                "caption":      lang['PART_CRITICALITY_CODE']
            },
            {
				"id":	'tcDetailGrid14',
                "alignment":          'center',
                "dataField":          'ulPartRev',
                "allowEditing":       false,
                "caption":            lang['PART_REVISION'],
                "calculateCellValue": (data) => data?.ulPartRev ? data?.ulPartRev : substPartRev
            },
            {
				"id":	'tcDetailGrid15',
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": false,
                "caption":      lang['UPPER_LEVEL_WORK_ORDER']
            },
            {
				"id":	'tcDetailGrid16',
                "alignment":    'center',
                "dataField":    'ulReceiverNumber',
                "allowEditing": false,
                "caption":      lang['UPPER_LEVEL_RECEIVER_NUMBER']
            },
            {
				"id":	'tcDetailGrid17',
                "alignment":    'center',
                "dataField":    'externallyManaged',
                "allowEditing": false,
                "caption":      lang['EXTERNALLY_MANAGED']
            },
            {
				"id":	'tcDetailGrid18',
                "alignment":    'center',
                "dataField":    'customerSerialNumber',
                "allowEditing": false,
                "caption":      lang['CUSTOMER_SERIAL_NUMBER']
            },
            {
				"id":	'tcDetailGrid19',
                "alignment":    'center',
                "dataField":    'ulRev',
                "allowEditing": false,
                "caption":      lang['CONFIGURATION_REVISION']
            },
            {
				"id":	'tcDetailGrid20',
                "alignment":    'center',
                "dataField":    'ulQuantity',
                "allowEditing": false,
                "caption":      lang['QUANTITY']
            },
            {
				"id":	'tcDetailGrid21',
                "alignment":    'center',
                "dataField":    'ulDateCode',
                "allowEditing": false,
                "caption":      lang['DATE_CODE']
            },
            {
				"id":	'tcDetailGrid22',
                "alignment":    'center',
                "dataField":    'ulHeatCode',
                "allowEditing": false,
                "caption":      lang['HEAT_CODE']
            },
            {
				"id":	'tcDetailGrid23',
                "alignment":    'center',
                "dataField":    'ulTraceCode',
                "allowEditing": false,
                "caption":      lang['TRACE_CODE']
            },
            {
				"id":	'tcDetailGrid24',
                "alignment":    'center',
                "dataField":    'configEffDate',
                "allowEditing": false,
                "caption":      lang['DATE_CONFIGURATION_EFFECTIVE']
            },
            {
				"id":	'tcDetailGrid25',
                "alignment":    'center',
                "dataField":    'configEffDate',
                "allowEditing": false,
                "caption":      lang['DATE_CONFIGURATION_EFFECTIVE']
            },
            {
				"id":	'tcDetailGrid26',
                "alignment":    'center',
                "dataField":    'storedUid',
                "allowEditing": false,
                "caption":      lang['STORED_UID']
            },
            {
				"id":	'tcDetailGrid27',
                "alignment":    'center',
                "dataField":    'concatenatedUid',
                "allowEditing": false,
                "caption":      lang['CONCATENATED_UID']
            },
            {
				"id":	'tcDetailGrid28',
                "alignment":    'center',
                "dataField":    'drawingRev',
                "allowEditing": false,
                "caption":      lang['DRAWING_REVISION']
            },
            {
				"id":	'tcDetailGrid29',
                "alignment":    'center',
                "dataField":    'drawingNumber',
                "allowEditing": false,
                "caption":      lang['DRAWING_NUMBER']
            },
            {
				"id":	'tcDetailGrid30',
                "alignment":    'center',
                "dataField":    'systemVersion',
                "allowEditing": false,
                "caption":      lang['SYSTEM_VERSION']
            },
            {
				"id":	'tcDetailGrid31',
                "alignment":    'center',
                "dataField":    'systemRevision',
                "allowEditing": false,
                "caption":      lang['SYSTEM_REVISION']
            },
            {
				"id":	'tcDetailGrid32',
                "alignment":    'center',
                "dataField":    'lineReplaceableUnit',
                "allowEditing": false,
                "caption":      lang['LINE_REPLACEABLE_UNIT']
            },
            {
				"id":	'tcDetailGrid33',
                "alignment":    'center',
                "dataField":    'customerReportable',
                "allowEditing": false,
                "caption":      lang['CUSTOMER_REPORTABLE']
            },
            {
				"id":	'tcDetailGrid34',
                "alignment":    'center',
                "dataField":    'ulPartPlanner',
                "allowEditing": false,
                "caption":      lang['PART_PLANNER']
            }
        ];
        if (displayRStatus) {
            columns.push({
                "alignment":    'center',
                "dataField":    'rstatus',
                "allowEditing": false,
                "caption":      lang['R_STATUS']
            });
        }
        return columns;
    }

    getLowerLevelAuditGridColumns ( lang: Map<string, string> ) {
        $log.info( "getLowerLevelAuditGridColumns: " );
        let columns: Array<TipGridColumn> = [
            {
				"id":	'tcDetailGrid35',
                "alignment":    'center',
                "dataField":    'llSerialNumber',
                "allowEditing": false,
                "caption":      lang['LOWER_LEVEL_SERIAL_NUMBER']
            },
            {
				"id":	'tcDetailGrid36',
                "alignment":    'center',
                "dataField":    'llPartNumber',
                "allowEditing": false,
                "caption":      lang['LOWER_LEVEL_PART_NUMBER']
            },
            {
				"id":	'tcDetailGrid37',
                "alignment":    'center',
                "dataField":    'partDesc',
                "allowEditing": false,
                "caption":      lang['DESCRIPTION']
            },
            {
				"id":	'tcDetailGrid38',
                "alignment":    'center',
                "dataField":    'partCriticality',
                "allowEditing": false,
                "caption":      lang['PART_CRITICALITY_CODE']
            },
            {
				"id":	'tcDetailGrid39',
                "alignment":    'center',
                "dataField":    'llDesignRevision',
                "allowEditing": false,
                "caption":      lang['LOWER_LEVEL_DESIGN_REVISION']
            },
            {
				"id":	'tcDetailGrid40',
                "alignment":    'center',
                "dataField":    'llPartRevision',
                "allowEditing": false,
                "caption":      lang['LOWER_LEVEL_BUILD_REVISION']
            },
            {
				"id":	'tcDetailGrid41',
                "alignment":    'center',
                "dataField":    'allowRevDifference',
                "allowEditing": false,
                "caption":      lang['ALLOW_REVISION_DIFFERENCE']
            },
            {
				"id":	'tcDetailGrid42',
                "alignment":    'center',
                "dataField":    'drawingRev',
                "allowEditing": false,
                "caption":      lang['LOWER_LEVEL_DRAWING_REVISION']
            },
            {
				"id":	'tcDetailGrid43',
                "alignment":    'center',
                "dataField":    'drawingNumber',
                "allowEditing": false,
                "caption":      lang['LOWER_LEVEL_DRAWING_NUMBER']
            },
            {
				"id":	'tcDetailGrid44',
                "alignment":    'center',
                "dataField":    'llRefDesignator',
                "allowEditing": false,
                "caption":      lang['REFERENCE_DESIGNATOR']
            },
            {
				"id":	'tcDetailGrid45',
                "alignment":    'center',
                "dataField":    'llOrder',
                "allowEditing": false,
                "caption":      lang['DISPLAY_ORDER']
            },
            {
				"id":	'tcDetailGrid46',
                "alignment":    'center',
                "dataField":    'llQuantity',
                "allowEditing": false,
                "caption":      lang['QUANTITY']
            },
            {
				"id":	'tcDetailGrid47',
                "alignment":    'center',
                "dataField":    'llQtyType',
                "allowEditing": false,
                "caption":      lang['QUANTITY_TYPE']
            },
            {
				"id":	'tcDetailGrid48',
                "alignment":    'center',
                "dataField":    'totalQuantity',
                "allowEditing": false,
                "caption":      lang['TOTAL_QUANTITY']
            },
            {
				"id":	'tcDetailGrid49',
                "alignment":    'center',
                "dataField":    'issuedQuantity',
                "allowEditing": false,
                "caption":      lang['ISSUED_QUANTITY']
            },
            {
				"id":	'tcDetailGrid50',
                "alignment":    'center',
                "dataField":    'lotCode',
                "allowEditing": false,
                "caption":      lang['LOT_CODE']
            },
            {
				"id":	'tcDetailGrid51',
                "alignment":    'center',
                "dataField":    'dateCode',
                "allowEditing": false,
                "caption":      lang['DATE_CODE']
            },
            {
				"id":	'tcDetailGrid52',
                "alignment":    'center',
                "dataField":    'receiverNumber',
                "allowEditing": false,
                "caption":      lang['RECEIVER_NUMBER']
            },
            {
				"id":	'tcDetailGrid53',
                "alignment":    'center',
                "dataField":    'heatCode',
                "allowEditing": false,
                "caption":      lang['HEAT_CODE']
            },
            {
				"id":	'tcDetailGrid54',
                "alignment":    'center',
                "dataField":    'traceCode',
                "allowEditing": false,
                "caption":      lang['TRACE_CODE']
            },
            {
				"id":	'tcDetailGrid55',
                "alignment":    'center',
                "dataField":    'workOrder',
                "allowEditing": false,
                "caption":      lang['WORK_ORDER']
            },
            {
				"id":	'tcDetailGrid56',
                "alignment":    'center',
                "dataField":    'traceBySerialNumber',
                "allowEditing": false,
                "caption":      lang['TRACE_BY_SERIAL_NUMBER']
            },
            {
				"id":	'tcDetailGrid57',
                "alignment":    'center',
                "dataField":    'traceByLotCode',
                "allowEditing": false,
                "caption":      lang['TRACE_BY_LOT_CODE']
            },
            {
				"id":	'tcDetailGrid58',
                "alignment":    'center',
                "dataField":    'traceByDateCode',
                "allowEditing": false,
                "caption":      lang['TRACE_BY_DATE_CODE']
            },
            {
				"id":	'tcDetailGrid59',
                "alignment":    'center',
                "dataField":    'traceByReceiverNumber',
                "allowEditing": false,
                "caption":      lang['TRACE_BY_RECEIVER_NUMBER']
            },
            {
				"id":	'tcDetailGrid60',
                "alignment":    'center',
                "dataField":    'traceByHeatCode',
                "allowEditing": false,
                "caption":      lang['TRACE_BY_HEAT_CODE']
            },
            {
				"id":	'tcDetailGrid61',
                "alignment":    'center',
                "dataField":    'traceByTraceCode',
                "allowEditing": false,
                "caption":      lang['TRACE_BY_TRACE_CODE']
            },
            {
				"id":	'tcDetailGrid62',
                "alignment":    'center',
                "dataField":    'traceByWorkOrder',
                "allowEditing": false,
                "caption":      lang['TRACE_BY_WORK_ORDER']
            },
            {
				"id":	'tcDetailGrid63',
                "alignment":    'center',
                "dataField":    'traceByUid',
                "allowEditing": false,
                "caption":      lang['TRACE_BY_UID']
            },
            {
				"id":	'tcDetailGrid64',
                "alignment":    'center',
                "dataField":    'traceByShelfLife',
                "allowEditing": false,
                "caption":      lang['TRACE_BY_SHELF_LIFE']
            },
            {
				"id":	'tcDetailGrid65',
                "alignment":    'center',
                "dataField":    'softwareRequired',
                "allowEditing": false,
                "caption":      lang['SOFTWARE_REQUIRED']
            },
            {
				"id":	'tcDetailGrid66',
                "alignment":    'center',
                "dataField":    'softwareType',
                "allowEditing": false,
                "caption":      lang['SOFTWARE_TYPE']
            },
            {
				"id":	'tcDetailGrid67',
                "alignment":    'center',
                "dataField":    'softwareCscName',
                "allowEditing": false,
                "caption":      lang['SOFTWARE_NAME']
            },
            {
				"id":	'tcDetailGrid68',
                "alignment":    'center',
                "dataField":    'softwareVersion',
                "allowEditing": false,
                "caption":      lang['SOFTWARE_VERSION']
            },
            {
				"id":	'tcDetailGrid69',
                "alignment":    'center',
                "dataField":    'itemType',
                "allowEditing": false,
                "caption":      lang['ITEM_TYPE']
            },
            {
				"id":	'tcDetailGrid70',
                "alignment":    'center',
                "dataField":    'llComponentFindNumber',
                "allowEditing": false,
                "caption":      lang['COMPONENT_FIND_NUMBER']
            },
            {
				"id":	'tcDetailGrid71',
                "alignment":    'center',
                "dataField":    'llComponentLnNumber',
                "allowEditing": false,
                "caption":      lang['COMPONENT_LINE_NUMBER']
            },
            {
				"id":	'tcDetailGrid72',
                "alignment":    'center',
                "dataField":    'llComponentType',
                "allowEditing": false,
                "caption":      lang['COMPONENT_TYPE']
            },
            {
				"id":	'tcDetailGrid73',
                "alignment":    'center',
                "dataField":    'llComponentRelease',
                "allowEditing": false,
                "caption":      lang['COMPONENT_RELEASED']
            },
            {
				"id":	'tcDetailGrid74',
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llComponentReleaseDate',
                "allowEditing": false,
                "caption":      lang['COMPONENT_RELEASE_DATE']
            },
            {
				"id":	'tcDetailGrid75',
                "alignment":    'center',
                "dataField":    'llComponentBomConfigId',
                "allowEditing": false,
                "caption":      lang['BOM_CONFIGURATION_ID']
            },
            {
				"id":	'tcDetailGrid76',
                "alignment":    'center',
                "dataField":    'llMakeBuy',
                "allowEditing": false,
                "caption":      lang['MAKE_OR_BUY']
            },
            {
				"id":	'tcDetailGrid77',
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llEffectStartDate',
                "allowEditing": false,
                "caption":      lang['COMPONENT_EFFECTIVE_START_DATE']
            },
            {
				"id":	'tcDetailGrid78',
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'llEffectEndDate',
                "allowEditing": false,
                "caption":      lang['COMPONENT_EFFECTIVE_END_DATE']
            },
            {
				"id":	'tcDetailGrid79',
                "alignment":    'center',
                "dataField":    'storedUid',
                "allowEditing": false,
                "caption":      lang['STORED_UID']
            },
            {
				"id":	'tcDetailGrid80',
                "alignment":    'center',
                "dataField":    'concatenatedUid',
                "allowEditing": false,
                "caption":      lang['CONCATENATED_UID']
            },
            {
				"id":	'tcDetailGrid81',
                "alignment":    'center',
                "dataField":    'lifeCycleDuration',
                "allowEditing": false,
                "caption":      lang['LIFE_CYCLE_DURATION']
            },
            {
				"id":	'tcDetailGrid82',
                "alignment":    'center',
                "dataField":    'timeControlledItem',
                "allowEditing": false,
                "caption":      lang['TIME_CONTROLLED_ITEM'],

            },
            {
				"id":	'tcDetailGrid83',
                "alignment":    'center',
                "dataField":    'lineReplaceableUnit',
                "allowEditing": false,
                "caption":      lang['LINE_REPLACEABLE_UNIT']
            },
            {
				"id":	'tcDetailGrid84',
                "alignment":    'center',
                "dataField":    'customerReportable',
                "allowEditing": false,
                "caption":      lang['CUSTOMER_REPORTABLE']
            },
            {
				"id":	'tcDetailGrid85',
                "alignment":    'center',
                "dataField":    'llCustCode',
                "allowEditing": false,
                "caption":      lang['CUSTOMER_CODE']
            },
            {
				"id":	'tcDetailGrid86',
                "alignment":    'center',
                "dataField":    'rawUid',
                "allowEditing": false,
                "caption":      lang['RAW_UID']
            },
            {
				"id":	'tcDetailGrid87',
                "alignment":    'center',
                "dataField":    'uidConfirmed',
                "allowEditing": false,
                "caption":      lang['UID_CONFIRMED']
            },
            {
				"id":	'tcDetailGrid88',
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateConfirmed',
                "allowEditing": false,
                "caption":      lang['DATE_UID_CONFIRMED']
            },
            {
				"id":	'tcDetailGrid89',
                "alignment":    'center',
                "dataField":    'whoConfirmed',
                "allowEditing": false,
                "caption":      lang['UID_CONFIRMED_BY']
            },
            {
				"id":	'tcDetailGrid90',
                "alignment":    'center',
                "dataField":    'buildComment',
                "allowEditing": false,
                "caption":      lang['BUILD_COMMENT']
            },
            {
				"id":	'tcDetailGrid91',
                "alignment":    'center',
                "dataField":    'componentRev',
                "allowEditing": false,
                "caption":      lang['COMPONENT_REVISION']
            },
            {
				"id":	'tcDetailGrid92',
                "alignment":    'center',
                "dataField":    'whoModified',
                "allowEditing": false,
                "caption":      lang['REVISED_BY']
            },
            {
				"id":	'tcDetailGrid93',
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateModified',
                "allowEditing": false,
                "caption":      lang['DATE_REVISED']
            },
            {
				"id":	'tcDetailGrid94',
                "alignment":    'center',
                "dataField":    'qaConfirmed',
                "allowEditing": false,
                "caption":      lang['CONFIRMED']
            },
            {
				"id":	'tcDetailGrid95',
                "alignment":    'center',
                "dataType":     "date",
                "dataField":    'dateQaConfirmed',
                "allowEditing": false,
                "caption":      lang['DATE_CONFIRMED']
            },
            {
				"id":	'tcDetailGrid96',
                "alignment":    'center',
                "dataField":    'whoQaConfirmed',
                "allowEditing": false,
                "caption":      lang['CONFIRMED_BY']
            },
            {
				"id":	'tcDetailGrid97',
                "alignment":    'center',
                "dataField":    'supplier',
                "allowEditing": false,
                "caption":      lang['SUPPLIER']
            },
            {
				"id":	'tcDetailGrid98',
                "alignment":    'center',
                "dataField":    'externallyManaged',
                "allowEditing": false,
                "caption":      lang['EXTERNALLY_MANAGED']
            },
            {
				"id":	'tcDetailGrid99',
                "alignment":    'center',
                "dataField":    'faiNumber',
                "allowEditing": false,
                "caption":      lang['FAI_NUMBER']
            },
            {
				"id":	'tcDetailGrid100',
                "alignment":    'center',
                "dataField":    'llPartPlanner',
                "allowEditing": false,
                "caption":      lang['PART_PLANNER']
            }

        ];
        return columns;
    }

    updateTcDetailData(resultList: TcFilterItemResponseDTO[], thisScope: TcComponent, associatedWorkOrder?: SfeWorkOrderDTO, 
        doNotCleartcLowerLevelList?: boolean): void {
        if (!associatedWorkOrder && thisScope instanceof ShopFloorExecutionComponent) {
            associatedWorkOrder = thisScope.domain.selectedWorkOrderData;
        }
        if (!doNotCleartcLowerLevelList) {
            while ( thisScope.domain.tcLowerLevelList.length > 0 ) {
                thisScope.domain.tcLowerLevelList.pop();
            }
        }
        let tcLowerLevelListForResultList: TcLowerLevel[] = [];
        for ( let item of resultList ) {
            if ( item.snUpperLevel.rstatus !== 'A' ) {
                console.log( `HAS NON A R STATUS: ${JSON.stringify( item.snUpperLevel )}` );
            }
            for ( let snLowerLevel of item.lowerConfigurationList ) {
                let entry = {
                    "ulSerialNumber":        item.snUpperLevel.ulSerialNumber,
                    "ulLotCode":             item.snUpperLevel.ulLotCode,
                    "ulPartNumber":          item.snUpperLevel.ulPartNumber,
                    "partDescription":       item.snUpperLevel.partDescription,
                    "ulQuantity":            item.snUpperLevel.ulQuantity,
                    "isConfigComplete":      item.snUpperLevel.isConfigComplete as TipBooleanType,
                    "ulInventoryItemNumber": item.snUpperLevel.inventoryItemNumber,
                    "ulWorkOrder":           item.snUpperLevel.workOrder
                };
                for ( let key in snLowerLevel ) {
                    entry[key] = snLowerLevel[key];
                }
                tcLowerLevelListForResultList.push( entry );
                if (!thisScope.isOperationalizedBom && snLowerLevel.stepOrder && snLowerLevel.stepOrder != 0) {
                    thisScope.isOperationalizedBom = true;
                }
            }
        }
        this.nextId = thisScope.domain.tcLowerLevelList.length;
        tcLowerLevelListForResultList.forEach( function ( element ) {
            element.id = this.nextId++;
            if (!element.llSerialNumber && associatedWorkOrder && associatedWorkOrder.orderQty > 0 && element.llQtyType === 'I') {
                element.totalRequiredQuantity = associatedWorkOrder.orderQty * element.llQuantity;
            } else if (associatedWorkOrder && associatedWorkOrder.orderQty > 0 && element.llQtyType === 'I') {
                element.totalRequiredQuantity = associatedWorkOrder.orderQty;
            } else if (associatedWorkOrder && associatedWorkOrder.orderQty > 0 && element.llQtyType === 'A') {
                element.totalRequiredQuantity = associatedWorkOrder.orderQty * element.llQuantity;
            } else {
                element.totalRequiredQuantity = element.llQuantity;
            }
        }, this );
        for ( let row of tcLowerLevelListForResultList ) {
            if ( row.isConfigComplete !== 'T' ) {
                thisScope.tcModifiedLowerLevelList.push( this.convertRow( row, false, false, false ) );
            }
        }
        thisScope.domain.tcLowerLevelList.push(...tcLowerLevelListForResultList);
        thisScope.domain.tcLowerLevelListCopy = lodash.cloneDeep(thisScope.domain.tcLowerLevelList);
        if (thisScope instanceof TcDetail) {
            thisScope.domain.tcLowerLevelListGridDataSource?.refreshMapSource();
        }
    }

    convertRow ( row, isDeleted, isModified, isInserted ) {
        let fields = [
            'llUlsn',
            'llSerialNumber',
            'llPartNumber',
            'llCustCode',
            'llsn',
            'llPartRevision',
            'ulRev',
            'risn',
            'llCustMtsn',
            'llRefDesignator',
            'businessUnit',
            'llOrder',
            'attachmentGrp',
            'lotCode',
            'dateCode',
            'receiverNumber',
            'traceBySerialNumber',
            'traceByLotCode',
            'traceByDateCode',
            'traceByReceiverNumber',
            'heatCode',
            'traceCode',
            'traceByHeatCode',
            'traceByTraceCode',
            'uidConfirmed',
            'dateConfirmed',
            'whoConfirmed',
            'storedUid',
            'llQuantity',
            'llQtyType',
            'llComponentFindNumber',
            'llComponentLnNumber',
            'llComponentType',
            'llMakeBuy',
            'llEffectStartDate',
            'llEffectEndDate',
            'llComponentRelease',
            'llComponentReleaseDate',
            'llComponentBomConfigId',
            'traceByUid',
            'rawUid',
            'concatenatedUid',
            'traceByWorkOrder',
            'workOrder',
            'llDesignRevision',
            'allowRevDifference',
            'traceByShelfLife',
            'lifeCycleDuration',
            'timeControlledItem',
            'softwareRequired',
            'itemType',
            'softwareType',
            'softwareCscName',
            'softwareVersion',
            'removedLlSerialNumber',
            'buildComment',
            'lineReplaceableUnit',
            'componentId',
            'componentRev',
            'qaConfirmed',
            'dateQaConfirmed',
            'whoQaConfirmed',
            'drawingRev',
            'drawingNumber',
            'supplier',
            'faiNumber',
            'customerReportable',
            'llPartPlanner',
            'phantomNextAssembly',
            'ecpNumber',
            'partDesc',
            'llcustText',
            'totalQuantity',
            'lowerLevelComments',
            'stepOrder',
            'container',
            'inventoryItemNumber',
            'traceByInventoryItemNumber',
            'shelfLifeExpiration',
            'shelfLifeWipExpiration',
            'stepOrderSub',
            'issuedQuantity',
            'cureStepOrder',
            'cureSubStepOrder',
            'llSupplyType',
            'ulWorkOrder'
        ];
        let rowCopy = this.cloneFields( row, fields );
        rowCopy.isDeleted = isDeleted;
        rowCopy.isModified = isModified;
        rowCopy.isInserted = isInserted;
        rowCopy.validateLotCode = false;
        rowCopy.isTextRevised = row.isLowerLevelTextRevised ? true : false;
        return rowCopy;
    }

    cloneFields ( ourObject, fields ) {
        if ( ourObject === null || typeof ourObject !== 'object' ) {
            return ourObject;
        }
        let copy = {};
        for ( let field of fields ) {
            if ( ourObject[field] !== undefined ) {
                copy[field] = ourObject[field];
            } else {
                copy[field] = null;
            }
        }
        return copy;
    }

    onEditorPreparing(e: EditorPreparingEvent, scope?: TcDetail) {
        if ( e.parentType == 'dataRow' ) {
            if ( e.dataField == 'llSerialNumber' ) {
                e.editorOptions.dataSource = e.row.data.serialNumList;
                if ( !e.row.data.serialNumList || e.row.data.serialNumList.length == 0 ) {
                    e.editorOptions.fieldEditEnabled = true;
                    e.editorName = "dxTextBox"; // from "dxSelectBox"
                } else {
                    e.editorName = "dxSelectBox";
                    e.editorOptions.fieldEditEnabled = false;
                }
                e.editorOptions.classList.add("uppercase");
                e.editorOptions.maxLength = 40;
                e.editorOptions.onValueChanged = (args) => {
                    scope?.checkAndClearQaConfirmedFields(args.value);
                    e.row.data.llSerialNumber = args.value;
                };
            }
            if ( e.dataField == 'lotCode' ) {
                e.editorOptions.dataSource = e.row.data.lotCodeList;
                if ( !e.row.data.lotCodeList || e.row.data.lotCodeList.length == 0 ) {
                    e.editorOptions.fieldEditEnabled = true;
                    e.editorName = "dxTextBox";
                } else {
                    e.editorName = "dxSelectBox";
                    e.editorOptions.fieldEditEnabled = false;
                }
                e.editorOptions.maxLength = 50;
                e.editorOptions.onValueChanged = (args) => {
                    scope?.checkAndClearQaConfirmedFields(args.value);
                    e.row.data.lotCode = args.value;
                };
            }
            if ( e.dataField == 'dateCode' ) {
                e.editorOptions.dataSource = e.row.data.dateCodeList;
                if ( !e.row.data.dateCodeList || e.row.data.dateCodeList.length == 0 ) {
                    e.editorOptions.fieldEditEnabled = true;
                    e.editorName = "dxTextBox";
                } else {
                    e.editorName = "dxSelectBox";
                    e.editorOptions.fieldEditEnabled = false;
                }
                e.editorOptions.maxLength = 20;
                e.editorOptions.onValueChanged = (args) => {
                    scope?.checkAndClearQaConfirmedFields(args.value);
                    e.setValue(args.value);
                };
            }
            if ( e.dataField == 'heatCode' ) {
                e.editorOptions.dataSource = e.row.data.heatCodeList;
                if ( !e.row.data.heatCodeList || e.row.data.heatCodeList.length == 0 ) {
                    e.editorOptions.fieldEditEnabled = true;
                    e.editorName = "dxTextBox";
                } else {
                    e.editorName = "dxSelectBox";
                    e.editorOptions.fieldEditEnabled = false;
                }
                e.editorOptions.maxLength = 20;
                e.editorOptions.onValueChanged = (args) => {
                    scope?.checkAndClearQaConfirmedFields(args.value);
                    e.setValue(args.value);
                };
            }
            if ( e.dataField == 'llDesignRevision' ) {
                e.editorOptions.maxLength = 20;
            }
            if ( e.dataField == 'llQtyType' ) {
                e.editorOptions.maxLength = 1;
            }
            if ( e.dataField == 'llComponentFindNumber' ) {
                e.editorOptions.maxLength = 4;
            }
            if ( e.dataField == 'llComponentType' ) {
                e.editorOptions.maxLength = 1;
            }
        }
    }

    onEditorPrepared ( e ) {
        if ( e.parentType === 'dataRow' ) {
            if ( e.dataField == 'softwareCscName' ) {
                let fld = e.editorElement[e.editorElement.data().dxComponents[0]]( 'instance' );
                if ( fld !== undefined ) {
                    fld.option( "disabled", !( e.row.data.softwareRequired == 'T' ) );
                }
            }
            if ( e.dataField == 'softwareVersion' ) {
                let fld = e.editorElement[e.editorElement.data().dxComponents[0]]( 'instance' );
                if ( fld !== undefined ) {
                    fld.option( "disabled", !( e.row.data.softwareRequired == 'T' ) );
                }
            }
        }
    }

    onRowClick ( e ) {
        if (!e.component.hasEditData()) {
            e.component.editRow(e.rowIndex);
        }
    }

    checkSnChars(row: TcLowerLevel, oldLlSerialNumber: string, thisScope: TcComponent): Promise<void> {
        let businessUnitObj = this.angularDataService.getUser().getUserData().businessUnitObj;
        let activateSnSpecialChars = false;
        let promise;
        if (row.llPartNumber) {
            let params = {
                "partNumber":   row.llPartNumber,
                "businessUnit": row.businessUnit ? row.businessUnit : this.angularDataService.getUser().getUserData().businessUnit
            };
            promise = firstValueFrom(this.getItemMaster(params, true)).then(data => {
                if (!data.message && data.itemMaster) {
                    activateSnSpecialChars = businessUnitObj.activateSnSpecialChars == 'T' && data.itemMaster.allowSnSpecialChars != 'T';
                    return activateSnSpecialChars;
                }
            });
        } else {
            promise = Promise.resolve([]);
        }
        return promise.then(() => {
            if (activateSnSpecialChars) {
                let regExp = thisScope.regexFromCommaList(businessUnitObj.specialCharacters);
                if (regExp.test(row.llSerialNumber)) {
                    let warntext = thisScope.vari[0].INVALID_SPECIAL_CHARS_IN_SN;
                    thisScope.warningMessage = warntext.replace( "%1%", businessUnitObj.specialCharacters );
                    thisScope.tipSharedService.messageDialogBoxService.show(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        row.llSerialNumber = oldLlSerialNumber;
                        thisScope.tcLowerLevelGrid.setFocusAndEditCell(row.id, "llSerialNumber");
                    });
                }
            }
        });
    }

    updateTraceByFields (row) {
        if (row.llPartNumber) {
            let params = {
                "partNumber":   row.llPartNumber,
                "businessUnit": row.businessUnit ? row.businessUnit : this.angularDataService.getUser().getUserData().businessUnit
            };
            return firstValueFrom(this.getItemMaster(params, true)).then(data => {
                if (!data.message && data.itemMaster) {
                    let itemMaster = data.itemMaster;
                    row.traceBySerialNumber = itemMaster.traceBySerialNumber;
                    row.traceByLotCode = itemMaster.traceByLotCode;
                    row.traceByDateCode = itemMaster.traceByDateCode;
                    row.traceByReceiverNumber = itemMaster.traceByReceiverNumber;
                    row.traceByHeatCode = itemMaster.traceByHeatCode;
                    row.traceByTraceCode = itemMaster.traceByTraceCode;
                    row.traceByUid = itemMaster.traceByUid;
                    row.traceByWorkOrder = itemMaster.traceByWorkOrder;
                    row.traceByShelfLife = itemMaster.traceByShelfLife;
                    if (!row.isInserted) {
                        row.isModified = true;
                    }
                }
            });
        } else {
            return Promise.resolve([]);
        }
    }

    rowUpdating(e: RowUpdatingEvent<TcLowerLevel, number>, thisScope: TcComponent): void {
        $log.info( 'rowUpdating:e', e );
        

        if ( e.newData.llSerialNumber || e.newData.llSerialNumber === "" && e.oldData.llSerialNumber !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            e.newData.validateSerialNumber = true;
            thisScope.skipLowerLevelValidation = false;
        }

        if ( e.newData.llPartNumber || e.newData.llPartNumber === "" && e.oldData.llPartNumber !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            e.newData.validatePartNumber = true;
            e.newData.validateSerialNumber = true;
            thisScope.skipLowerLevelValidation = false;
        } else {
            e.newData.validatePartNumber = false;
        }

        if ( e.newData.heatCode || e.newData.heatCode === "" && e.oldData.heatCode !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            e.newData.validateHeatCode = true;
            thisScope.skipLowerLevelValidation = false;
        } else {
            e.newData.validateHeatCode = false;
        }

        if ( e.newData.lotCode || e.newData.lotCode === "" && e.oldData.lotCode !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            e.newData.validateLotCode = true;
            thisScope.skipLowerLevelValidation = false;
        } else {
            e.newData.validateLotCode = false;
        }

        if ( e.newData.traceCode || e.newData.traceCode === "" && e.oldData.traceCode !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            e.newData.validateTraceCode = true;
            thisScope.skipLowerLevelValidation = false;
        } else {
            e.newData.validateTraceCode = false;
        }

        if ( e.newData.dateCode || e.newData.dateCode === "" && e.oldData.dateCode !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            e.newData.validateDateCode = true;
            thisScope.skipLowerLevelValidation = false;
        } else {
            e.newData.validateDateCode = false;
        }

        if ( e.newData.workOrder || e.newData.workOrder === "" && e.oldData.workOrder !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            e.newData.validateWorkOrder = e.oldData.traceByWorkOrder == 'T';
            thisScope.skipLowerLevelValidation = false;
        } else {
            e.newData.validateWorkOrder = false;
        }

        if ( e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            e.newData.validateReceiverNumber = true;
            thisScope.skipLowerLevelValidation = false;
        } else {
            e.newData.validateReceiverNumber = false;
        }

        if ( e.newData.shelfLifeExpiration || e.newData.shelfLifeExpiration === "" && e.oldData.shelfLifeExpiration !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            thisScope.skipLowerLevelValidation = false;
        } 

        if ( e.newData.shelfLifeExpirationDate || e.newData.shelfLifeExpirationDate === "" && e.oldData.shelfLifeExpirationDate !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            thisScope.skipLowerLevelValidation = false;
        } 

        if ( e.newData.inventoryItemNumber || e.newData.inventoryItemNumber === "" && e.oldData.inventoryItemNumber !== "" ) {
            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            e.newData.validateInventoryItemNumber = e.oldData.traceByInventoryItemNumber == 'T';
            thisScope.skipLowerLevelValidation = false;
        } else {
            e.newData.validateInventoryItemNumber = false;
        }

       
        if ( ( e.newData.llPartNumber || e.newData.llPartNumber === "" && e.oldData.llPartNumber !== "" ) ||
            ( e.newData.inventoryItemNumber || e.newData.inventoryItemNumber === "" && e.oldData.inventoryItemNumber !== "" ) ||
            ( e.newData.llSerialNumber || e.newData.llSerialNumber === "" && e.oldData.llSerialNumber !== "" ) ||
            ( e.newData.lotCode || e.newData.lotCode === "" && e.oldData.lotCode !== "" ) ||
            ( e.newData.dateCode || e.newData.dateCode === "" && e.oldData.dateCode !== "" ) ||
            ( e.newData.traceCode || e.newData.traceCode === "" && e.oldData.traceCode !== "" ) ||
            ( e.newData.heatCode || e.newData.heatCode === "" && e.oldData.heatCode !== "" ) ||
            ( e.newData.workOrder || e.newData.workOrder === "" && e.oldData.workOrder !== "" ) ||
            ( e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "" ) ||
            ( e.newData.llDesignRevision || e.newData.llDesignRevision === "" && e.oldData.llDesignRevision !== "" ) ||
            ( e.newData.llPartRevision || e.newData.llPartRevision === "" && e.oldData.llPartRevision !== "" ) ||
            ( e.newData.allowRevDifference || e.newData.allowRevDifference === "" && e.oldData.allowRevDifference !== "" ) ||
            ( e.newData.drawingRev || e.newData.drawingRev === "" && e.oldData.drawingRev !== "" ) ||
            ( e.newData.drawingNumber || e.newData.drawingNumber === "" && e.oldData.drawingNumber !== "" ) ||
            ( e.newData.llQuantity || isNullOrEmpty(e.newData.llQuantity) && !isNullOrEmpty(e.oldData.llQuantity) ) ||
            ( e.newData.llRefDesignator || e.newData.llRefDesignator === "" && e.oldData.llRefDesignator !== "" ) ||
            ( e.newData.llQtyType || e.newData.llQtyType === "" && e.oldData.llQtyType !== "" ) ||
            ( e.newData.totalQuantity || isNullOrEmpty(e.newData.totalQuantity) && !isNullOrEmpty(e.oldData.totalQuantity) ) ||
            ( e.newData.softwareVersion || e.newData.softwareVersion === "" && e.oldData.softwareVersion !== "" ) ||
            ( e.newData.llCustCode || e.newData.llCustCode === "" && e.oldData.llCustCode !== "" ) ||
            ( e.newData.buildComment || e.newData.buildComment === "" && e.oldData.buildComment !== "" ) ||
            ( e.newData.supplier || e.newData.supplier === "" && e.oldData.supplier !== "" ) ||
            ( e.newData.faiNumber || isNullOrEmpty(e.newData.faiNumber) && !isNullOrEmpty(e.oldData.faiNumber) ) ||
            ( e.newData.ecpNumber || e.newData.ecpNumber === "" && e.oldData.ecpNumber !== "" ) ||
            ( e.newData.softwareCscName || e.newData.softwareCscName === "" && e.oldData.softwareCscName !== "" ) ||
            ( e.newData.shelfLifeExpiration || e.newData.shelfLifeExpiration == null && e.oldData.shelfLifeExpiration != null ) ||
            ( e.newData.shelfLifeWipExpiration || e.newData.shelfLifeWipExpiration == null && e.oldData.shelfLifeWipExpiration != null ) ) {
            // ||
            // (e.oldData.softwareRequired == "T" && ((!e.oldData.softwareVersion && !e.newData.softwareVersion) || (e.oldData.softwareVersion && e.oldData.softwareVersion == "")))) {
            if ( e.newData.llSerialNumber === undefined ) {
                e.newData.llSerialNumber = e.oldData.llSerialNumber;
            }
            if ( e.newData.lotCode === undefined ) {
                e.newData.lotCode = e.oldData.lotCode;
            }
            if ( e.newData.heatCode === undefined ) {
                e.newData.heatCode = e.oldData.heatCode;
            }
            if ( e.newData.traceCode === undefined ) {
                e.newData.traceCode = e.oldData.traceCode;
            }
            if ( e.newData.dateCode === undefined ) {
                e.newData.dateCode = e.oldData.dateCode;
            }
            if ( e.newData.llPartNumber === undefined ) {
                e.newData.llPartNumber = e.oldData.llPartNumber;
            }
            if ( e.newData.inventoryItemNumber === undefined ) {
                e.newData.inventoryItemNumber = e.oldData.inventoryItemNumber;
            }
            if ( e.newData.workOrder === undefined ) {
                e.newData.workOrder = e.oldData.workOrder;
            }
            if ( e.newData.receiverNumber === undefined ) {
                e.newData.receiverNumber = e.oldData.receiverNumber;
            }
            if ( e.newData.llDesignRevision === undefined ) {
                e.newData.llDesignRevision = e.oldData.llDesignRevision;
            }
            if ( e.newData.llPartRevision === undefined ) {
                e.newData.llPartRevision = e.oldData.llPartRevision;
            }
            if ( e.newData.allowRevDifference === undefined ) {
                e.newData.allowRevDifference = e.oldData.allowRevDifference;
            }
            if ( e.newData.drawingRev === undefined ) {
                e.newData.drawingRev = e.oldData.drawingRev;
            }
            if ( e.newData.drawingNumber === undefined ) {
                e.newData.drawingNumber = e.oldData.drawingNumber;
            }
            if ( e.newData.llQuantity === undefined ) {
                e.newData.llQuantity = e.oldData.llQuantity;
            }
            if ( e.newData.llQtyType === undefined ) {
                e.newData.llQtyType = e.oldData.llQtyType;
            }
            if ( e.newData.totalQuantity === undefined ) {
                e.newData.totalQuantity = e.oldData.totalQuantity;
            }
            if ( e.newData.softwareVersion === undefined ) {
                e.newData.softwareVersion = e.oldData.softwareVersion;
            }
            if ( e.newData.llCustCode === undefined ) {
                e.newData.llCustCode = e.oldData.llCustCode;
            }
            if ( e.newData.buildComment === undefined ) {
                e.newData.buildComment = e.oldData.buildComment;
            }
            if ( e.newData.llRefDesignator === undefined ) {
                e.newData.llRefDesignator = e.oldData.llRefDesignator;
            }
            if ( e.newData.supplier === undefined ) {
                e.newData.supplier = e.oldData.supplier;
            }
            if ( e.newData.faiNumber === undefined ) {
                e.newData.faiNumber = e.oldData.faiNumber;
            }
            if ( e.newData.ecpNumber === undefined ) {
                e.newData.ecpNumber = e.oldData.ecpNumber;
            }
            if ( e.newData.softwareCscName === undefined ) {
                e.newData.softwareCscName = e.oldData.softwareCscName;
            }

            if (e.newData.cureStepOrder === undefined) {
                e.newData.cureStepOrder = e.oldData.cureStepOrder;
            }

            if (e.newData.cureSubStepOrder === undefined) {
                e.newData.cureSubStepOrder = e.oldData.cureSubStepOrder;
            }

            if (e.newData.llSerialNumber) {
                e.newData.llSerialNumber = lodash.toUpper(e.newData.llSerialNumber);
                thisScope.llSerialNumberChanged = e.newData.llSerialNumber != e.oldData.llSerialNumber;
                thisScope.oldLlSerialNumber = e.oldData.llSerialNumber;
            }

            if (e.newData.llPartNumber) {
                e.newData.llPartNumber = lodash.toUpper( e.newData.llPartNumber );
                thisScope.llPartNumberChanged = e.newData.llPartNumber != e.oldData.llPartNumber;
            }

            if (e.newData.llRefDesignator || e.newData.llRefDesignator === "" && e.oldData.llRefDesignator !== "") {
                e.newData.llRefDesignator = lodash.toUpper(e.newData.llRefDesignator);
                if (!e.oldData.isInserted) {
                    e.newData.isModified = true;
                }
            }
            if (e.newData.stepOrder || isNullOrEmpty(e.newData.stepOrder) && !isNullOrEmpty(e.oldData.stepOrder)) {
                if (!e.oldData.isInserted) {
                    e.newData.isModified = true;
                }
            }
            if (e.newData.stepOrderSub || isNullOrEmpty(e.newData.stepOrderSub) && !isNullOrEmpty(e.oldData.stepOrderSub)) {
                if (!e.oldData.isInserted) {
                    e.newData.isModified = true;
                }
            }

            if (e.newData.cureStepOrder || isNullOrEmpty(e.newData.cureStepOrder) && !isNullOrEmpty(e.oldData.cureStepOrder)) {
                if (!e.oldData.isInserted) {
                    e.newData.isModified = true;
                }
            }

            if (e.newData.cureSubStepOrder || isNullOrEmpty(e.newData.cureSubStepOrder) && !isNullOrEmpty(e.oldData.cureSubStepOrder)) {
                if (!e.oldData.isInserted) {
                    e.newData.isModified = true;
                }
            }

            if ( !e.oldData.isInserted ) {
                e.newData.isModified = true;
            }
            if ( !thisScope.skipLowerLevelValidation ) {
                thisScope.currentLowerRecord = e.oldData;
                thisScope.skipLowerLevelValidation = true;
                let d = $.Deferred();
                e.cancel = d.promise();
                this.validateLowerLevelRowInputs( e )
                    .then( data => {
                        if ( data.isValid ) {
                          
                            e.newData.partDesc = data.partDesc;
                            if (thisScope instanceof TcDetail) {
                                thisScope.isFailedLowerLevelValidation = false;
                            }
                            d.resolve();
                        } else {
                            let errors = JSON.parse( data.invalidFieldMessage );
                            let warnings = JSON.parse( data.notFoundFieldMessage );
                            let inValidSnPnCombination = JSON.parse( data.notValidSnPnCombination );
                            if ( errors || inValidSnPnCombination ) {
                                e.component.cancelEditData();
                                if (thisScope instanceof TcDetail) {
                                    thisScope.domain.isRowUpdated = false;
                                }
                                d.reject();
                            } else {
                                d.resolve();
                            }
                            this.handleErrorAndWarnings( errors, warnings, inValidSnPnCombination, e.oldData, thisScope );
                       
                        }
                    } );
            }
        }
        if (( e.newData.traceBySerialNumber || e.newData.traceBySerialNumber === "" && e.oldData.traceBySerialNumber !== "" ) ||
        ( e.newData.traceByLotCode || e.newData.traceByLotCode === "" && e.oldData.traceByLotCode !== "" ) ||
        ( e.newData.traceByDateCode || e.newData.traceByDateCode === "" && e.oldData.traceByDateCode !== "" ) ||
        ( e.newData.traceByReceiverNumber || e.newData.traceByReceiverNumber === "" && e.oldData.traceByReceiverNumber !== "" ) ||
        ( e.newData.traceByHeatCode || e.newData.traceByHeatCode === "" && e.oldData.traceByHeatCode !== "" ) ||
        ( e.newData.traceByTraceCode || e.newData.traceByTraceCode === "" && e.oldData.traceByTraceCode !== "" ) ||
        ( e.newData.traceByWorkOrder || e.newData.traceByWorkOrder === "" && e.oldData.traceByWorkOrder !== "" ) ||
        ( e.newData.traceByUid || e.newData.traceByUid === "" && e.oldData.traceByUid !== "" ) ||
        ( e.newData.traceByShelfLife || e.newData.traceByShelfLife === "" && e.oldData.traceByShelfLife !== "" ) ||
        ( e.newData.traceByInventoryItemNumber || e.newData.traceByInventoryItemNumber === "" && e.oldData.traceByInventoryItemNumber !== "" ) ) {
            if ( e.newData.traceByLotCode === undefined ) {
                e.newData.traceByLotCode = e.oldData.traceByLotCode;
            }
            if ( e.newData.traceByDateCode === undefined ) {
                e.newData.traceByDateCode = e.oldData.traceByDateCode;
            }
            if ( e.newData.traceByReceiverNumber === undefined ) {
                e.newData.traceByReceiverNumber = e.oldData.traceByReceiverNumber;
            }
            if ( e.newData.traceByHeatCode === undefined ) {
                e.newData.traceByHeatCode = e.oldData.traceByHeatCode;
            }
            if ( e.newData.traceByTraceCode === undefined ) {
                e.newData.traceByTraceCode = e.oldData.traceByTraceCode;
            }
            if ( e.newData.traceByWorkOrder === undefined ) {
                e.newData.traceByWorkOrder = e.oldData.traceByWorkOrder;
            }
            if ( e.newData.traceByUid === undefined ) {
                e.newData.traceByUid = e.oldData.traceByUid;
            }
            if ( e.newData.traceByShelfLife === undefined ) {
                e.newData.traceByShelfLife = e.oldData.traceByShelfLife;
            }
            if ( e.newData.traceByInventoryItemNumber === undefined ) {
                e.newData.traceByInventoryItemNumber = e.oldData.traceByInventoryItemNumber;
            }
            e.newData.traceByModified = true;
        }
    }

    validateLowerLevelRowInputs ( e ) {
        let qryParms: TraceableConfigurationPickListRequestDTO = {};
        qryParms.id = e.oldData.id;
        qryParms.partNumber = e.newData.llPartNumber != undefined ? e.newData.llPartNumber : e.oldData.llPartNumber;
        qryParms.serialNumber = e.newData.llSerialNumber != undefined ? e.newData.llSerialNumber : e.oldData.llSerialNumber;
        qryParms.lotCode = e.newData.lotCode != undefined ? e.newData.lotCode : e.oldData.lotCode;
        qryParms.dateCode = e.newData.dateCode != undefined ? e.newData.dateCode : e.oldData.dateCode;
        qryParms.traceCode = e.newData.traceCode != undefined ? e.newData.traceCode : e.oldData.traceCode;
        qryParms.heatCode = e.newData.heatCode != undefined ? e.newData.heatCode : e.oldData.heatCode;
        qryParms.workOrder = e.newData.workOrder != undefined ? e.newData.workOrder : e.oldData.workOrder;
        qryParms.inventoryItemNumber = e.newData.inventoryItemNumber != undefined ? e.newData.inventoryItemNumber : e.oldData.inventoryItemNumber;
        qryParms.receiverNumber = e.newData.receiverNumber != undefined ? e.newData.receiverNumber : e.oldData.receiverNumber;
        qryParms.businessUnit = this.angularDataService.getUser().getUserData().businessUnit;
        qryParms.masterBusinessUnit = this.angularDataService.getUser().getUserData().masterBusinessUnit;
        qryParms.validateSerialNumber = e.newData.validateSerialNumber;
        qryParms.validatePartNumber = e.newData.validatePartNumber;
        qryParms.validateLotCode = e.newData.validateLotCode;
        qryParms.validateDateCode = e.newData.validateDateCode;
        qryParms.validateTraceCode = e.newData.validateTraceCode;
        qryParms.validateHeatCode = e.newData.validateHeatCode;
        qryParms.validateWorkOrder = e.newData.validateWorkOrder;
        qryParms.validateReceiverNumber = e.newData.validateReceiverNumber;
        qryParms.validateInventoryItemNumber = e.newData.validateInventoryItemNumber;
        qryParms.shelfLifeExpiration = e.newData.shelfLifeExpiration != undefined ? this.dateToFrmtDate(e.newData.shelfLifeExpiration) : this.dateToFrmtDate(e.oldData.shelfLifeExpiration);
        qryParms.shelfLifeWipExpiration = e.newData.shelfLifeWipExpiration != undefined ? this.dateToFrmtDateDetailedWithoutAmPm(e.newData.shelfLifeWipExpiration) : this.dateToFrmtDateDetailedWithoutAmPm(e.oldData.shelfLifeWipExpiration);
                // qryParms.software
        $log.warn( 'validateLowerLevelRowInputs:qryParms', qryParms );
        let rtn = firstValueFrom(this.checkLowerLevelRowInputs( qryParms ))
            .then( data => {
                return data;
            } );
        return rtn;
    }

    handleErrorAndWarnings(errorString, warningString, inValidSnPnCombination, rowData: TcLowerLevel, thisScope: TcComponent): void {
        let invalidFields = "";
        let invalidFieldsArray: string[] = [];
        let notFoundFields = "";
        let notFoundFieldsArray: string[] = [];
        let lang = thisScope.vari[0];
        let warningStringShelf = "";
        let warningStringShelfWip = "";
        let warningStringSnPnCombo = "";
        if ( inValidSnPnCombination ) {
            let message = lang['THE_FOLLOWING_COMBINATIONS_OF_SN_PN_ARE_NOT_ON_FILE'] + " \n";
            let dataGrid = thisScope.tcLowerLevelGrid.getGridInstance();
            Object.keys( inValidSnPnCombination ).some( function ( key, index, _arr ) {
                let keyNum = dataGrid.getRowIndexByKey( Number( key ) );
                if ( dataGrid.getCellElement( keyNum, "llSerialNumber" ) ) {
                    dataGrid.getCellElement( keyNum, "llSerialNumber" ).classList.add( "tip-red-background" );
                }
                if ( dataGrid.getCellElement( keyNum, "llPartNumber" ) ) {
                    dataGrid.getCellElement( keyNum, "llPartNumber" ).classList.add( "tip-red-background" );
                }
            }, this );
            thisScope.tcLowerLevelGrid.getGridInstance().selectRows( [ rowData.id ], false );
            thisScope.warningMessage = message;
            thisScope.tipSharedService.messageDialogBoxService.show(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                thisScope.tcLowerLevelGrid.setFocusAndEditCell(rowData.id, "llSerialNumber");
            });
        } else if ( errorString ) {
            Object.keys( errorString ).some( function ( key, index, _arr ) {
                switch ( key ) {
                    case "LOT_CODE":
                        invalidFields += lang['LOT_CODE'];
                        invalidFieldsArray.push( "LOT_CODE" );
                        break;
                    case "DATE_CODE":
                        invalidFields += " " + lang['DATE_CODE'];
                        invalidFieldsArray.push( "DATE_CODE" );
                        break;
                    case "TRACE_CODE":
                        invalidFields += " " + lang['TRACE_CODE'];
                        invalidFieldsArray.push( "TRACE_CODE" );
                        break;
                    case "HEAT_CODE":
                        invalidFields += " " + lang['HEAT_CODE'];
                        invalidFieldsArray.push( "HEAT_CODE" );
                        break;
                    case "WO":
                        invalidFields += " " + lang['WORK_ORDER'];
                        invalidFieldsArray.push( "WO" );
                        break;
                    case "REC_NUM":
                        invalidFields += " " + lang['RECEIVER_NUMBER'];
                        invalidFieldsArray.push( "REC_NUM" );
                        break;
                    case "PN":
                        invalidFields += " " + lang['PART_NUMBER'];
                        invalidFieldsArray.push( "PN" );
                        break;
                    case "SN":
                        invalidFields += lang['SERIAL_NUMBER'];
                        invalidFieldsArray.push( "SERIAL_NUMBER" );
                        break;
                    case "SHELF_LIFE_EXPIRATION_DATE":
                        invalidFields += lang['SHELF_LIFE_EXPIRATION_DATE'];
                        invalidFieldsArray.push( "SHELF_LIFE_EXPIRATION_DATE" );
                        break;
                    case "SHELF_LIFE_WIP_EXPIRATION_DATE":
                        invalidFields += lang['SHELF_LIFE_WIP_EXPIRATION_DATE'];
                        invalidFieldsArray.push( "SHELF_LIFE_WIP_EXPIRATION_DATE" );
                        break;
                    case "THE_SHELF_LIFE_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION_DO_YOU_WISH_TO_CONTINUE":
                        warningStringShelf = lang['THE_SHELF_LIFE_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION_DO_YOU_WISH_TO_CONTINUE'];
                        break;
                    case "THE_SHELF_LIFE_WIP_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION_DO_YOU_WISH_TO_CONTINUE":
                        warningStringShelfWip = lang['THE_SHELF_LIFE_WIP_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION_DO_YOU_WISH_TO_CONTINUE'];
                        break;
                    case "INVENTORY_ITEM_NUMBER":
                        invalidFields += lang['INVENTORY_ITEM_NUMBER'];
                        invalidFieldsArray.push( "INVENTORY_ITEM_NUMBER" );
                        break;
                    case "ITEM_EXCEEDED_LIFE_LIMIT_EXP_DATE_TC_LL":
                        invalidFields += lang['ITEM_EXCEEDED_LIFE_LIMIT_EXP_DATE_TC_LL'];
                        invalidFieldsArray.push( "INVENTORY_ITEM_NUMBER" );
                        break;
                }
                if ( invalidFieldsArray.length > 0 ) {
                    return true;
                }
            }, this );
        }
        if (warningStringShelf) {
            thisScope.warningMessageYesNo = warningStringShelf;
            thisScope.focusId = "shelfLifeExpiration";
            showModal('#warningMessageYesNoModal')
        }
        if (warningStringShelfWip) {
            thisScope.warningMessageYesNo = warningStringShelfWip;
            thisScope.focusId = "shelfLifeWipExpiration";
            showModal('#warningMessageYesNoModal');
        }
        if ( invalidFields.length > 0 ) {
            thisScope.warningMessage = lang['FOLLOWING_FIELDS_ARE_INVALID'] + invalidFields;
            thisScope.tipSharedService.messageDialogBoxService.show(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                thisScope.tcLowerLevelGrid.setFocusAndEditCell(rowData.id, this.getFieldMap().get(invalidFieldsArray[0]));
            });
            this.showFailedCellRed( invalidFieldsArray, rowData, thisScope );
        } else if ( warningString && !inValidSnPnCombination ) {
            Object.keys( warningString ).some( function ( key, index, _arr ) {
                switch ( key ) {
                    case "LOT_CODE":
                        notFoundFields += lang['LOT_CODE'];
                        notFoundFieldsArray.push( "LOT_CODE" );
                        break;
                    case "DATE_CODE":
                        notFoundFields += " " + lang['DATE_CODE'];
                        notFoundFieldsArray.push( "DATE_CODE" );
                        break;
                    case "TRACE_CODE":
                        notFoundFields += " " + lang['TRACE_CODE'];
                        notFoundFieldsArray.push( "TRACE_CODE" );
                        break;
                    case "HEAT_CODE":
                        notFoundFields += " " + lang['HEAT_CODE'];
                        notFoundFieldsArray.push( "HEAT_CODE" );
                        break;
                    case "WO":
                        notFoundFields += " " + lang['WORK_ORDER'];
                        notFoundFieldsArray.push( "WO" );
                        break;
                    case "REC_NUM":
                        notFoundFields += " " + lang['RECEIVER_NUMBER'];
                        notFoundFieldsArray.push( "REC_NUM" );
                        break;
                    case "PN":
                        notFoundFields += " " + lang['PART_NUMBER'];
                        notFoundFieldsArray.push( "PN" );
                        break;
                    case "SN":
                        notFoundFields += lang['SERIAL_NUMBER'];
                        notFoundFieldsArray.push( "SERIAL_NUMBER" );
                        break;
                    case "INVENTORY_ITEM_NUMBER":
                        notFoundFields += lang['INVENTORY_ITEM_NUMBER'];
                        notFoundFieldsArray.push( "INVENTORY_ITEM_NUMBER" );
                        break;
                    case "SN_PN_COMBO":
                        warningStringSnPnCombo = lang['THE_FOLLOWING_COMBINATIONS_OF_SN_PN_ARE_NOT_ON_FILE'];
                        break;
                }
            }, this );
            thisScope.warningMessageYesNo = "";
            if (warningStringSnPnCombo) {
                thisScope.warningMessageYesNo = warningStringSnPnCombo;
                thisScope.focusId = "llSerialNumber";
            }
            if ( notFoundFields.length > 0) {
                if (thisScope.warningMessageYesNo.length) {
                    thisScope.warningMessageYesNo += "\n";
                }
                thisScope.warningMessageYesNo += lang['FOLLOWING_FIELDS_ARE_NOT_FOUND'].replace( "%1%", notFoundFields );
                thisScope.focusId = this.getFieldMap().get(notFoundFieldsArray[0]);
                this.showFailedCellYellow( notFoundFieldsArray, rowData, thisScope );
            }
            if (thisScope.warningMessageYesNo.length) {
                if (notFoundFields.length == 0) {
                    thisScope.warningMessageYesNo = thisScope.warningMessageYesNo + "\n" + lang['DO_YOU_WISH_TO_CONTINUE'];
                }
                showModal('#warningMessageYesNoModal')
            }
        }
    }

    showFailedCellRed(invalidFieldArrayList: string[], rowData: TcLowerLevel, thisScope: TcComponent): void {
        let dataGrid = thisScope.tcLowerLevelGrid.getGridInstance();
        let rowIndex = dataGrid.getRowIndexByKey( rowData.id );
        thisScope.tcLowerLevelGrid.getGridInstance().selectRows( [ rowData.id ], false );
        let fieldMap = this.getFieldMap();
        for ( let i = 0 ; i < invalidFieldArrayList.length;i++ ) {
            if ( dataGrid.getCellElement( rowIndex, fieldMap.get( invalidFieldArrayList[i] ) ) ) {
                dataGrid.getCellElement( rowIndex, fieldMap.get( invalidFieldArrayList[i] ) ).classList.add( "tip-red-background" );
            }
        }
    }

    showFailedCellYellow(notFoundFieldArrayList: string[], rowData: TcLowerLevel, thisScope: TcComponent): void {
        let dataGrid = thisScope.tcLowerLevelGrid.getGridInstance();
        let rowIndex = dataGrid.getRowIndexByKey( rowData.id );
        thisScope.tcLowerLevelGrid.getGridInstance().selectRows( [ rowData.id ], false );
        let fieldMap = this.getFieldMap();
        for ( let i = 0 ; i < notFoundFieldArrayList.length;i++ ) {
            if ( dataGrid.getCellElement( rowIndex, fieldMap.get( notFoundFieldArrayList[i] ) ) ) {
                dataGrid.getCellElement( rowIndex, fieldMap.get( notFoundFieldArrayList[i] ) ).classList.add( "tip-yellow-background" );
            }
        }
    }

    getFieldMap () {
        let fieldMap = new Map();
        fieldMap.set( "LOT_CODE", "lotCode" );
        fieldMap.set( "DATE_CODE", "dateCode" );
        fieldMap.set( "HEAT_CODE", "heatCode" );
        fieldMap.set( "TRACE_CODE", "traceCode" );
        fieldMap.set( "REC_NUM", "receiverNumber" );
        fieldMap.set( "WO", "workOrder" );
        fieldMap.set( "PN", "llPartNumber" );
        fieldMap.set( "SERIAL_NUMBER", "llSerialNumber" );
        fieldMap.set( "INVENTORY_ITEM_NUMBER", "inventoryItemNumber" );
        fieldMap.set( "SHELF_LIFE_EXPIRATION_DATE", "shelfLifeExpiration" );
        fieldMap.set( "SHELF_LIFE_WIP_EXPIRATION_DATE", "shelfLifeWipExpiration" );
        return fieldMap;
    }

    commitRowChangesForValidate(thisScope: TcComponent): Promise<void> {
        thisScope.skipDupRowValidation = true; //Skip duplicate sn/pn check on row change.
        return thisScope.tcLowerLevelGrid.getGridInstance().saveEditData().then(()=> {
            thisScope.skipDupRowValidation = false;
        });
    }

    validateChanges(thisScope: TcComponent) {
        let deferred = ($).Deferred(); //mob 7/15/16 #32909

        this.waitForAutoPopulatedData = () =>{
            if ( this.isPopulating ) {
                setTimeout( this.waitForAutoPopulatedData, 500 );
            } else {
                let cont = true;
                let rows = [];
                thisScope.domain.tcLowerLevelList.forEach( element => {
                    if ( (element.isInserted || element.isModified) && !thisScope.canIgnoreLowerLevel(element.llComponentType) ) {
                        let row = lodash.cloneDeep(element);
                        row.llComponentReleaseDate = typeof row.llComponentReleaseDate != 'string' ? dateToFrmtDate(row.llComponentReleaseDate) : row.llComponentReleaseDate;
                        row.llEffectStartDate = typeof row.llEffectStartDate != 'string' ? dateToFrmtDate(row.llEffectStartDate) : row.llEffectStartDate;
                        row.llEffectEndDate = typeof row.llEffectEndDate != 'string' ? dateToFrmtDate(row.llEffectEndDate) : row.llEffectEndDate;
                        row.dateConfirmed = typeof row.dateConfirmed != 'string' ? dateToFrmtDate(row.dateConfirmed) : row.dateConfirmed;
                        row.dateModified = typeof row.dateModified != 'string' ? dateToFrmtDate(row.dateModified) : row.dateModified;
                        row.shelfLifeExpiration = row.shelfLifeExpiration != undefined ? dateToFrmtDate(row.shelfLifeExpiration) : row.shelfLifeExpiration;
                        row.shelfLifeWipExpiration = row.shelfLifeWipExpiration != undefined ? dateToFrmtDateDetailed(row.shelfLifeWipExpiration) : row.shelfLifeWipExpiration;
                        row.dateQaConfirmed = typeof row.dateQaConfirmed != 'string' ? dateToFrmtDate(row.dateQaConfirmed) : row.dateQaConfirmed;
                        rows.push(row);
                    }
                }, this );
                //JPC 7/29/16 ID#32909 call server(rows)  validateLowerLevel() Pass down the rows that need to be validated.
                let qryParms = { "lowerConfigurationList": rows };
                qryParms = this.mergeWithCommonData( qryParms );
                this.validateLowerLevel( qryParms ).subscribe( result =>{
                    $log.info( "validateLowerLevel", result );
                    if ( result.lowerLevelRowValidationResponseDTO && result.lowerLevelRowValidationResponseDTO.isValid == false ) {
                        cont = false;
                        let errors = JSON.parse( result.lowerLevelRowValidationResponseDTO.invalidFieldMessage );
                        let warning = JSON.parse( result.lowerLevelRowValidationResponseDTO.notFoundFieldMessage );
                        let inValidSnPnCombination = JSON.parse( result.lowerLevelRowValidationResponseDTO.notValidSnPnCombination );
                        let failedRow = thisScope.domain.tcLowerLevelList.filter(item => item.id == result.lowerLevelRowValidationResponseDTO.id)[0];
                        if (thisScope instanceof TcDetail) {
                            thisScope.failedRow = failedRow;
                        }
                        this.handleErrorAndWarnings( errors, warning, inValidSnPnCombination, failedRow, thisScope );
                        if (thisScope instanceof TcDetail) {
                            thisScope.isApplyClicked = false;
                        }
                    } else {
                        //TODO - get snsetup object
                        if ( result.llCheckRows ) {
                            result.llCheckRows.forEach( row =>{
                                cont = this.checkDupCount( row.ulLlDupCheckResponseDTO, row.lowerConfigurationRecord, thisScope );
                            } );
                        }
                    }

                    if ( cont && ( result.message ) && ( result.messageType == "ERROR" ) ) {
                        cont = false;
                        let warningMessage = "Cannot Complete this Configuration: " + result.message;
                        thisScope.tipSharedService.messageDialogBoxService.show(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK);
                        if (thisScope instanceof TcDetail) {
                            thisScope.isApplyClicked = false;
                        }
                    }

                    deferred.resolve( cont );
                    } );
            }
        };
        this.waitForAutoPopulatedData();
        return deferred.promise();
    }

    //Merge in the work order, business unit and master business unit.
    mergeWithCommonData ( data ) {
        return lodash.merge( {}, this.angularDataService.getUser().getUserData(), data );
    }
    checkDoubles ( data ) {
        $log.info( "checkDoubles", data );
        let qryParms: any = {};
        qryParms.ulsn = data.llUlsn,
        qryParms.partNumber = data.llPartNumber,
        qryParms.serialNumber = data.llSerialNumber,
        // spelling issues, 2 different spellings require this
        qryParms.businessUnit = data.businessUnit || data.businesUnit;
        $log.info( "checkDoubles:qryParms", qryParms );
        let rtn = firstValueFrom(this.checkTcLlDups( qryParms ))
            .then( response => {
                return response;
            } );
        return rtn;
    }

    //Given the server side database query for duplicates results (dupCheckCount) and the current row data, complete the validation of sn/pn duplicates.
    checkDupCount(dupCheckCount: UlLlDupCheckResponseDTO, rowdata: TcLowerLevel, thisScope: TcComponent): boolean {
        let cont = true;
       
        let dups = thisScope.domain.tcLowerLevelList.filter( ( el ) =>{
            return el.llSerialNumber == rowdata.llSerialNumber &&
                    el.llPartNumber == rowdata.llPartNumber;
        } );

        let maxDups = 1;
        if ( dupCheckCount.allowDupLlForAQty == 'T' ) {
            maxDups = dupCheckCount.allowDupLlForQty;
        }
        if ( ( thisScope.snSetupObj.allowDupLl == "F" && dups.length > 1 ) || dups.length + dupCheckCount.duplicateCount > maxDups ) {
            thisScope.warningMessage = '';
            if ( dupCheckCount.ulSerialNumber || dupCheckCount.ulPartNumber ) {
                thisScope.warningMessage = thisScope.vari[0].WARN_PART_NUMBER_SERIAL_NUMBER_REVISION_EXIST;
                thisScope.warningMessage = thisScope.warningMessage.replace("(%1%)", dupCheckCount.ulSerialNumber).replace("(%2%)", dupCheckCount.ulPartNumber).replace("(%3%)", dupCheckCount.ulRev);
            }
            if ( thisScope.snSetupObj.allowDupLl != "F" ) {
                thisScope.warningMessage = thisScope.warningMessage.concat( "This serial number " ).concat( rowdata.llSerialNumber ).concat( " / part number " ).concat( rowdata.llPartNumber )
                    .concat( " combination exceeded the maximum allowed of " ).concat( maxDups ).concat( ".  \n" );
            }
            thisScope.warningMessage = thisScope.warningMessage.concat( "Please re-enter the correct data on the selected row." );

            let grid = thisScope.tcLowerLevelGrid.getGridInstance();
            let key = grid.keyOf( rowdata );
            /** Clear the duplicate row so the user can re-enter */
            grid.selectRows( key, false );
            let rowDataToClear = grid.getSelectedRowsData()[0];
            if ( rowDataToClear ) {
                if ( rowDataToClear.llSerialNumber && rowDataToClear.llSerialNumber !== "" ) {
                    rowDataToClear.llSerialNumber = "";
                }
                if ( rowDataToClear.heatCode && rowDataToClear.heatCode !== "" ) {
                    rowDataToClear.heatCode = "";
                }
                if ( rowDataToClear.lotCode && rowDataToClear.lotCode !== "" ) {
                    rowDataToClear.lotCode = "";
                }
                if ( rowDataToClear.traceCode && rowDataToClear.traceCode !== "" ) {
                    rowDataToClear.traceCode = "";
                }
                if ( rowDataToClear.dateCode && rowDataToClear.dateCode !== "" ) {
                    rowDataToClear.dateCode = "";
                }
                $log.info( 'rowDataToClear', rowDataToClear );
                rowDataToClear.isModified = true;
                grid.saveEditData();
                grid.refresh();
            }
           
            thisScope.tipSharedService.messageDialogBoxService.show(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                thisScope.tcLowerLevelGrid.setFocusAndEditCell(rowdata.id,  "llSerialNumber");
            });
            if (thisScope instanceof TcDetail) {
                thisScope.isApplyClicked = false;
            }

            // thisScope.curEditRow = key;
            cont = false;
        }
        return cont;
    }

    findUpperLevel ( upperLevels, businessUnit, ulsn, ulRev ) {
        for ( let upperLevel of upperLevels ) {
            if ( upperLevel.businessUnit === businessUnit && upperLevel.ulsn === ulsn && upperLevel.ulRev == ulRev ) {
                return upperLevel;
            }
        }
        let upperLevel = {
            "loginId":                this.angularDataService.getUser().getUserData().loginId,
            "businessUnit":           businessUnit,
            "ulsn":                   ulsn,
            "ulRev":                  ulRev,
            "lowerConfigurationList": []
        };
        upperLevels.push( upperLevel );
        return upperLevel;
    }

    getBomPartRevListColumns ( lang: Map<string, string>, substPartRev, substWorkOrder) {
        let columns: Array<TipGridColumn> =  [
            {
				"id":	'tcDetailGrid101',
                "alignment": "center",
                "dataField": 'ulPartNumber',
                "caption":   lang['PART_NUMBER']
            },
            {
				"id":	'tcDetailGrid102',
                "alignment":          "center",
                "dataField":          'ulPartRev',
                "caption":            lang['PART_REVISION'],
                "calculateCellValue": (data) => data?.ulPartRev ? data?.ulPartRev : substPartRev
            },
            {
				"id":	'tcDetailGrid103',
                "alignment":          "center",
                "dataField":          'workOrder',
                "caption":            lang['WORK_ORDER'],
                "calculateCellValue": (data) => data?.workOrder ? data?.workOrder : substWorkOrder
            }

        ];
        return columns;
    }

    createIndependentTcRecord(params: TcCreateResponseDTO) {
      
       return this.angularDataService.createIndependentTcRecord(params).pipe(map(response => response.body));
    }

    getTcNewDataRowObjDefaults(ulsn, businessUnit, ulQuantity, loginId) {
        // $log.info('getTcNewDataRowObjDefaults()', ulsn, businessUnit, ulQuantity, loginId);
    /*  "llsn": 1461,
        "ulRev": 1.004,
  */
        let rtn: any = {};
        rtn.llUlsn = ulsn;
        rtn.businessUnit = businessUnit;
        rtn.llSerialNumber = '';
        rtn.lotCode = '';
        rtn.heatCode = '';
        rtn.totalQuantity = 1 * ulQuantity;
        rtn.llQuantity = 1;
        rtn.llPartNumber = '';
        rtn.llPartDesc = null;
        rtn.llRefDesignator = null;
        rtn.llDesignRevision = null;
        rtn.whoModified = loginId;
        rtn.llCustMtsn = 0;
        rtn.attachmentGrp = 0;
        rtn.traceBySerialNumber = 'F';
        rtn.traceByLotCode = 'F';
        rtn.traceByHeatCode = 'F';
        rtn.llComponentBomConfigId = 0;
        rtn.llcustText = "";
        rtn.isTextRevised = false;
        rtn.isInserted = true;
        rtn.isDeleted = false;
        rtn.isModified = false;
        rtn.workOrder = '';

        return rtn;
    }

    getWorkOrderForPNSN(params: SfeFindWorkOrderListRequestDTO) {
   
       return this.angularDataService.findWorkOrderList(params);
    }

    getWorkOrderDetails(params: WorkOrderQueryRequestDTO) {
        return this.angularDataService.getWOQueryResult(params).pipe(map(response => response.body));
    }

    /** Convert date object into mm/dd/yyyy format */
    dateToFrmtDate(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (month + '/' + day + '/' + year);
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }

    //Convert date object into detailed date string (mm/dd/yyy HH:mm:ss)
    dateToFrmtDateDetailedWithoutAmPm(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            str = "" + date.getHours();
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds );
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }

    getTcShelfLifeUpdateData(params) {
      
       return this.angularDataService.getTcShelfLifeUpdateData(params).pipe(map(response => response.body));
    }

    updateInventoryFromTC(params) {
      
       return this.angularDataService.updateInventoryFromTC(params).pipe(map(response => response.body));
    }

    getLatestInventoryShelfLifeData(params) {
       
        return this.angularDataService.getLatestInventoryShelfLifeData(params).pipe(map(response => response.body));
    }

   
}

