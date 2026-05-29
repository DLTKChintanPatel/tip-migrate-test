'use strict';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { firstValueFrom } from 'src/sm_client/app/utils/observableUtils';
import { TcCreateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tcCreateResponseDTO.model';
import { SfeFindWorkOrderListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/sfeFindWorkOrderRequestDTO.model';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { ApproveDeviceApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/approveDeviceApprovalRequestDTO.model';
import { DeviceApprovalRequestDTO } from 'src/sm_client/app/common/dataservice/dto/deviceApprovalRequestDTO.model';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { RecordLockingRequestDTO } from 'src/sm_client/app/common/dataservice/dto/recordLockingRequestDTO.model';
import { UpdateDrillDownOperationsRequestDTO } from 'src/sm_client/app/common/dataservice/dto/updateDrillDownOperationsRequestDTO.model';
import { OperationCodeRequestDTO } from 'src/sm_client/app/common/dataservice/dto/operationCodeRequestDTO.model';
import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm } from 'src/sm_client/app/utils/dateUtils';
import { IpInspectResultComponent } from '../../ipInspect/ipInspectResult/ipInspectResult.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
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
import { TipBooleanType, TipPair } from 'src/sm_client/app/types/tipBasicTypes';
import { UlLlDupCheckResponseDTO } from 'src/sm_client/app/common/dataservice/dto/ulLlDupCheckResponseDTO.model';
import { isNullOrEmpty, isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import moment from 'moment';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { ValidateLowerLevelResponseDTO } from 'src/sm_client/app/common/dataservice/dto/validateLowerLevelResponseDTO.model';
import { ItemMasterRequestDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterRequestDTO.model';
import { ItemMasterResponseDTO } from 'src/sm_client/app/common/dataservice/dto/itemMasterResponseDTO.model';
import { BusinessUnitDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitDTO.model';
import { TraceableConfigurationGetRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableConfigurationGetRequestDTO.model';
import { LowerLevelRowValidationResponseDTO } from 'src/sm_client/app/common/dataservice/dto/lowerLevelRowValidationResponseDTO.model';
import { SfeFindWorkOrderListResponseDTO } from 'src/sm_client/app/common/dataservice/dto/sfeFindWorkOrderListResponseDTO.model';
import { TcGetLowerRequestDTO } from 'src/sm_client/app/common/dataservice/dto/tcGetLowerRequestDTO.model';
import { TcGetResponseDTO } from 'src/sm_client/app/common/dataservice/dto/tcGetResponseDTO.model';
import { traceableConfigurationCompleteRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableConfigurationCompleteRequestDTO.model';
import { TraceableConfigCustomDataRequestDTO } from 'src/sm_client/app/common/dataservice/dto/traceableConfigCustomDataRequestDTO.model';
import { TraceableConfigCustomDataResponseDTO } from 'src/sm_client/app/common/dataservice/dto/traceableConfigCustomDataResponseDTO.model';
import { ValidateLowerLevelRequestDTO } from 'src/sm_client/app/common/dataservice/dto/validateLowerLevelRequestDTO.model';
import { RiTransact } from 'src/sm_client/app/common/dataservice/domain/riTransact.model';

type TcComponent = TcDetail | ShopFloorExecutionComponent;

@Injectable({
    providedIn: 'root' 
})
export class TcDetailService {
    nextId: number;
    focusId: string;
    rowUpdatingResolveFunc: (shouldContinue: boolean) => void;
    dataFieldMap: { [key: string]: string } = {
        LOT_CODE: "lotCode",
        DATE_CODE: "dateCode",
        HEAT_CODE: "heatCode",
        TRACE_CODE: "traceCode",
        RECEIVER_NUMBER: "receiverNumber",
        WORK_ORDER: "workOrder",
        PART_NUMBER: "llPartNumber",
        SERIAL_NUMBER: "llSerialNumber",
        SHELF_LIFE_EXPIRATION_DATE: 'shelfLifeExpiration',
        SHELF_LIFE_WIP_EXPIRATION_DATE: 'shelfLifeWipExpiration',
        INVENTORY_ITEM_NUMBER: 'inventoryItemNumber',
        ITEM_EXCEEDED_LIFE_LIMIT_EXP_DATE_TC_LL: 'inventoryItemNumber'
    };

    constructor (public angularDataService: AngularDataService ) {
    }

    filterTraceableConfiguration(params: TcFilterRequestDTO): Observable<TcFilterResponseDTO> {
       return this.angularDataService.filterTraceableConfiguration(params).pipe(map(response => response.body));
    }

    getSnSetup () {
        return this.angularDataService.getSnSetup().pipe(map(response => response.body));
    }

    getTraceableConfig ( params: TcGetLowerRequestDTO ): Observable<TcGetResponseDTO> {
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

    completeTraceableConfigureation ( params: traceableConfigurationCompleteRequestDTO ): Observable<TcGetResponseDTO> {
      
       return this.angularDataService.completeTraceableConfigureation(params).pipe(map(response => response.body));
    }

    checkLowerLevelRowInputs ( qryParms: TraceableConfigurationPickListRequestDTO ): Observable<LowerLevelRowValidationResponseDTO> {
      
        return this.angularDataService.checkLowerLevelRowInputs(qryParms).pipe(map(response => response.body));
    }

    checkTcLlDups(qryParms: TraceableConfigurationGetRequestDTO): Observable<UlLlDupCheckResponseDTO> {
       
        return this.angularDataService.checkTcLlDups(qryParms).pipe(map(response => response.body));
    }

    validateLowerLevel(qryParms: ValidateLowerLevelRequestDTO): Observable<ValidateLowerLevelResponseDTO > {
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

    getSavedCustomElementDataForTraceableConfig(params: TraceableConfigCustomDataRequestDTO): Observable<TraceableConfigCustomDataResponseDTO> {
        return this.angularDataService.getSavedCustomElementDataForTraceableConfig(params).pipe(map(response => response.body));
    }
    getItemMaster(params: ItemMasterRequestDTO, hideLoadPanel: boolean): Observable<ItemMasterResponseDTO> {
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
            while ( thisScope.domain.tcLowerLevelList().length > 0 ) {
                thisScope.domain.tcLowerLevelList.update(arr => { const newArr = [...arr]; newArr.pop(); return newArr; });
            }
        }
        let tcLowerLevelListForResultList: TcLowerLevel[] = [];
        for ( let item of resultList ) {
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
                    entry[key] = (key !== "customElementDataMap") ? snLowerLevel[key] : new Map(Object.entries(snLowerLevel[key]).map(([key, value]) => [Number(key), value]));
                }
                tcLowerLevelListForResultList.push( entry );
                if (!thisScope.isOperationalizedBom && snLowerLevel.stepOrder && snLowerLevel.stepOrder != 0) {
                    thisScope.isOperationalizedBom = true;
                }
            }
        }
        this.nextId = thisScope.domain.tcLowerLevelList().length;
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
        thisScope.domain.tcLowerLevelList.update(arr => [...arr, ...tcLowerLevelListForResultList]);
        thisScope.domain.tcLowerLevelListCopy = lodash.cloneDeep(thisScope.domain.tcLowerLevelList());
        if (thisScope instanceof TcDetail) {
            thisScope.updateLowerLevelAfterFetchingData();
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

    onEditorPreparing(e: EditorPreparingEvent) {
        if ( e.parentType == 'dataRow' ) {
            const fieldsToCapitalize = ['llPartNumber', 'llSerialNumber', 'lotCode', 'dateCode', 'heatCode', 
                'traceCode', 'workOrder', 'receiverNumber', 'inventoryItemNumber', 'llRefDesignator', 
                'softwareCscName', 'softwareVersion', 'llDesignRevision', 'llPartRevision'];
            if (fieldsToCapitalize.includes(e.dataField)) {
                e.editorElement.classList.add("uppercase");
                e.editorOptions.onValueChanged = (args) => {
                    let value = args.value ? args.value.toUpperCase() : '';
                    e.setValue(value);
                };
            }
            if ( e.dataField == 'llSerialNumber' ) {
                e.editorOptions.dataSource = e.row.data.serialNumList;
                if ( !e.row.data.serialNumList || e.row.data.serialNumList.length == 0 ) {
                    e.editorOptions.fieldEditEnabled = true;
                    e.editorName = "dxTextBox"; // from "dxSelectBox"
                } else {
                    e.editorName = "dxSelectBox";
                    e.editorOptions.fieldEditEnabled = false;
                }
                e.editorOptions.maxLength = 40;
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

    async rowUpdating(e: RowUpdatingEvent<TcLowerLevel, number>, thisScope: TcComponent): Promise<void> {
        let skipLowerLevelValidation = true;

        if (e.newData.llSerialNumber || e.newData.llSerialNumber === "" && e.oldData.llSerialNumber !== "") {
            e.newData.validateSerialNumber = true;
            skipLowerLevelValidation = false;
        }

        if (e.newData.llPartNumber || e.newData.llPartNumber === "" && e.oldData.llPartNumber !== "") {
            e.newData.validatePartNumber = true;
            e.newData.validateSerialNumber = true;
            skipLowerLevelValidation = false;
        }

        if (e.newData.heatCode || e.newData.heatCode === "" && e.oldData.heatCode !== "") {
            e.newData.validateHeatCode = true;
            skipLowerLevelValidation = false;
        }

        if (e.newData.lotCode || e.newData.lotCode === "" && e.oldData.lotCode !== "") {
            e.newData.validateLotCode = true;
            skipLowerLevelValidation = false;
        }

        if (e.newData.traceCode || e.newData.traceCode === "" && e.oldData.traceCode !== "") {
            e.newData.validateTraceCode = true;
            skipLowerLevelValidation = false;
        }

        if (e.newData.dateCode || e.newData.dateCode === "" && e.oldData.dateCode !== "") {
            e.newData.validateDateCode = true;
            skipLowerLevelValidation = false;
        }

        if (e.newData.workOrder || e.newData.workOrder === "" && e.oldData.workOrder !== "") {
            e.newData.validateWorkOrder = true;
            skipLowerLevelValidation = false;
        }

        if (e.newData.receiverNumber || e.newData.receiverNumber === "" && e.oldData.receiverNumber !== "") {
            e.newData.validateReceiverNumber = true;
            skipLowerLevelValidation = false;
        }

        if (e.newData.shelfLifeExpiration || e.newData.shelfLifeExpiration === null && e.oldData.shelfLifeExpiration !== null) {
            skipLowerLevelValidation = false;
        }
        e.newData.validateShelfLifeExpire = e.oldData.validateShelfLifeExpire !== false;

        if (e.newData.shelfLifeWipExpiration || e.newData.shelfLifeWipExpiration === null && e.oldData.shelfLifeWipExpiration !== null) {
            skipLowerLevelValidation = false;
        }
        e.newData.validateShelfLifeWipExpire = e.oldData.validateShelfLifeWipExpire !== false;

        if (e.newData.inventoryItemNumber || e.newData.inventoryItemNumber === "" && e.oldData.inventoryItemNumber !== "") {
            e.newData.validateInventoryItemNumber = true;
            skipLowerLevelValidation = false;
        }

        if (skipLowerLevelValidation) {
            return;
        }

        if (e.newData.llSerialNumber === undefined) {
            e.newData.llSerialNumber = e.oldData.llSerialNumber;
        }
        if (e.newData.lotCode === undefined) {
            e.newData.lotCode = e.oldData.lotCode;
        }
        if (e.newData.heatCode === undefined) {
            e.newData.heatCode = e.oldData.heatCode;
        }
        if (e.newData.traceCode === undefined) {
            e.newData.traceCode = e.oldData.traceCode;
        }
        if (e.newData.dateCode === undefined) {
            e.newData.dateCode = e.oldData.dateCode;
        }
        if (e.newData.llPartNumber === undefined) {
            e.newData.llPartNumber = e.oldData.llPartNumber;
        }
        if (e.newData.inventoryItemNumber === undefined) {
            e.newData.inventoryItemNumber = e.oldData.inventoryItemNumber;
        }
        if (e.newData.workOrder === undefined) {
            e.newData.workOrder = e.oldData.workOrder;
        }
        if (e.newData.receiverNumber === undefined) {
            e.newData.receiverNumber = e.oldData.receiverNumber;
        }
        if (e.newData.shelfLifeExpiration === undefined) {
            e.newData.shelfLifeExpiration = e.oldData.shelfLifeExpiration;
        }
        if (e.newData.shelfLifeWipExpiration === undefined) {
            e.newData.shelfLifeWipExpiration = e.oldData.shelfLifeWipExpiration;
        }

        thisScope.currentLowerRecord = e.oldData;
        let d = $.Deferred();
        e.cancel = d.promise();

        let shouldContinue = await this.checkSnCharsAndDuplicates(e, thisScope);
        if (!shouldContinue) {
            const grid = (thisScope.tcLowerLevelGrid as any)();
            if (grid) {
                this.cancelRowUpdating(e, d, grid);
            }
            return;
        }

        const data = await this.validateLowerLevelRowInputs(e);
        if (data.isValid) {
            e.newData.partDesc = data.partDesc;
            d.resolve();
            return;
        }

        let errors = JSON.parse(data.invalidFieldMessage);
        let warnings = JSON.parse(data.notFoundFieldMessage);
        let inValidSnPnCombination = JSON.parse(data.notValidSnPnCombination);
        shouldContinue = await this.handleErrorAndWarnings(errors, warnings, inValidSnPnCombination, e.oldData.id, thisScope);

        if (shouldContinue) {
            this.clearLowerLevelValidationFields(e.newData as TcLowerLevel, thisScope);
            d.resolve();
        } else {
            const grid = (thisScope.tcLowerLevelGrid as any)();
            if (grid) {
                this.cancelRowUpdating(e, d, grid);
            }
        }
    }

    cancelRowUpdating(e: RowUpdatingEvent<TcLowerLevel>, deferred: JQueryDeferred<string>, tcLowerLevelGrid: GridComponent) {
        e.component.cancelEditData();
        deferred.reject('Validation Failed');
        this.rejectRowUpdatingFunc();
        // The setTimeout() function lets the grid revert the invalid values before focusing on a gridCell.
        setTimeout(() => {
            tcLowerLevelGrid.setFocusAndEditCell(e.oldData.id, this.focusId);
        }, 0);
    }

    isUpdatingValueValid(tcLowerLevelGrid: GridComponent): Promise<boolean> {
        const dataGrid = tcLowerLevelGrid.getGridInstance();
        let rowUpdatingPromise = Promise.resolve(true);
        if (dataGrid.hasEditData()) {
            rowUpdatingPromise = new Promise<boolean>(resolve => this.rowUpdatingResolveFunc = resolve);
        }
        return rowUpdatingPromise;
    }

    resolveRowUpdatingFunc(thisScope: TcComponent, rowdata: TcLowerLevel): void {
        if (this.rowUpdatingResolveFunc) {
            this.rowUpdatingResolveFunc(true);
            this.rowUpdatingResolveFunc = null;
        }
        rowdata.isModified = true;
        thisScope.isTcLowerUpdated = true;
        if (thisScope instanceof TcDetail) {
            thisScope.lockIfUnlocked();
        }
    }

    rejectRowUpdatingFunc() {
        if (this.rowUpdatingResolveFunc) {
            this.rowUpdatingResolveFunc(false);
            this.rowUpdatingResolveFunc = null;
        }
    }

    async checkSnCharsAndDuplicates(e: RowUpdatingEvent<TcLowerLevel, number>, thisScope: TcComponent): Promise<boolean> {
        let rowData: TcLowerLevel = {
            businessUnit:   e.oldData.businessUnit,
            llUlsn:         e.oldData.llUlsn,
            id:             e.oldData.id,
            llPartNumber:   e.newData.llPartNumber,
            llSerialNumber: e.newData.llSerialNumber
        }
        if (e.newData.validateSerialNumber && e.newData.llSerialNumber) {
            const passed = await this.checkSnChars(rowData, thisScope);
            if (!passed) {
                return false;
            }
        }
        if ((e.newData.validateSerialNumber || e.newData.validatePartNumber) && e.newData.llSerialNumber) {
            const dupCheckResponse = await this.checkDoubles(rowData);
            return this.checkDupCount(dupCheckResponse, rowData, thisScope, true);
        }
        return true;
    }

    async checkSnChars(rowData: TcLowerLevel, thisScope: TcComponent): Promise<boolean> {
        let businessUnitObj: BusinessUnitDTO = thisScope.userData.businessUnitObj;
        if (!rowData.llPartNumber || businessUnitObj.activateSnSpecialChars != 'T') {
            return true;
        }

        let params: ItemMasterRequestDTO = {
            "partNumber":   rowData.llPartNumber,
            "businessUnit": rowData.businessUnit ?? thisScope.userData.businessUnit
        };
        const data = await firstValueFrom(this.getItemMaster(params, true));
        if (data?.itemMaster?.allowSnSpecialChars == 'T') {
            return true;
        }

        let regExp = thisScope.regexFromCommaList(businessUnitObj.specialCharacters);
        if (regExp.test(rowData.llSerialNumber)) {
            thisScope.warningMessage = thisScope.getVariMessage('INVALID_SPECIAL_CHARS_IN_SN');
            thisScope.warningMessage = thisScope.warningMessage.replace("%1%", businessUnitObj.specialCharacters);
            await thisScope.showMessageBox(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK);
            this.focusId = 'llSerialNumber';
            return false;
        }
        return true;
    }

    checkDoubles(rowdData: TcLowerLevel): Promise<UlLlDupCheckResponseDTO> {
        const qryParms: TraceableConfigurationGetRequestDTO = {
            businessUnit: rowdData.businessUnit,
            ulsn:         rowdData.llUlsn,
            partNumber:   rowdData.llPartNumber,
            serialNumber: rowdData.llSerialNumber
        }
        return firstValueFrom(this.checkTcLlDups(qryParms));
    }

    async checkDupCount(dupCheckResponse: UlLlDupCheckResponseDTO, rowdData: TcLowerLevel, 
        thisScope: TcComponent, rowUpdating?: boolean): Promise<boolean> {
        let duplicates = thisScope.domain.tcLowerLevelList().filter(lower =>
            lower.llSerialNumber == rowdData.llSerialNumber && lower.llPartNumber == rowdData.llPartNumber);
        let allowedMaxDuplicates = 1;
        if (dupCheckResponse.allowDupLlForAQty == 'T' && thisScope.snSetupObj.allowDupLl == 'T') {
            allowedMaxDuplicates = dupCheckResponse.allowDupLlForQty;
        }
        
        // dupCheckResponse.duplicateCount: Duplicates across other Traceable Configurations.
        // duplicates.length: Duplicates within the same Traceable Configuration.
        // +1 (conditional): If the current row is not yet updated (i.e., not yet saved in the data source).
        if (dupCheckResponse.duplicateCount + duplicates.length + (rowUpdating ? 1 : 0) <= allowedMaxDuplicates) {
            return true;
        }

        thisScope.warningMessage = '';
        if (dupCheckResponse.ulSerialNumber || dupCheckResponse.ulPartNumber) {
            thisScope.warningMessage = thisScope.getVariMessage('WARN_PART_NUMBER_SERIAL_NUMBER_REVISION_EXIST');
            thisScope.warningMessage = thisScope.warningMessage.replace("(%1%)", dupCheckResponse.ulSerialNumber)
                .replace("(%2%)", dupCheckResponse.ulPartNumber).replace("(%3%)", String(dupCheckResponse.ulRev)).concat(".\n");
        }
        if (thisScope.snSetupObj.allowDupLl == 'T') {
            thisScope.warningMessage = thisScope.warningMessage.concat("This serial number ")
                .concat(rowdData.llSerialNumber).concat(" / part number ").concat(rowdData.llPartNumber)
                .concat(" combination exceeded the maximum allowed of ").concat(String(allowedMaxDuplicates)).concat(".\n");
        }
        thisScope.warningMessage = thisScope.warningMessage.concat("Please re-enter the correct data on the selected row.");
        
        await thisScope.showMessageBox(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK);
        this.focusId = 'llSerialNumber';
        return false;           
    }

    validateLowerLevelRowInputs(e: RowUpdatingEvent<TcLowerLevel, number>): Promise<LowerLevelRowValidationResponseDTO> {
        let qryParms: TraceableConfigurationPickListRequestDTO = {};
        qryParms.id = e.oldData.id;
        qryParms.partNumber = e.newData.llPartNumber;
        qryParms.serialNumber = e.newData.llSerialNumber;
        qryParms.lotCode = e.newData.lotCode;
        qryParms.dateCode = e.newData.dateCode;
        qryParms.traceCode = e.newData.traceCode;
        qryParms.heatCode = e.newData.heatCode;
        qryParms.workOrder = e.newData.workOrder;
        qryParms.inventoryItemNumber = e.newData.inventoryItemNumber;
        qryParms.receiverNumber = e.newData.receiverNumber;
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
        qryParms.validateShelfLifeExpire = e.newData.validateShelfLifeExpire;
        qryParms.validateShelfLifeWipExpire = e.newData.validateShelfLifeWipExpire;
        qryParms.shelfLifeExpiration = dateToFrmtDate(e.newData.shelfLifeExpiration);
        qryParms.shelfLifeWipExpiration = dateToFrmtDateDetailedWithoutAmPm(e.newData.shelfLifeWipExpiration);
        return firstValueFrom(this.checkLowerLevelRowInputs(qryParms));
    }

    async handleErrorAndWarnings(errorString, warningString, inValidSnPnCombination, rowKey: number, thisScope: TcComponent): Promise<boolean> {
        if (typeof thisScope.warningMessageYesNo === 'function') {
            (thisScope.warningMessageYesNo as any).set('');
        } else {
            thisScope.warningMessageYesNo = '';
        }
        if (inValidSnPnCombination) {
            return this.handleInValidSnPnCombination(rowKey, thisScope);
        } else if (errorString) {
            return this.handleErrorString(errorString, rowKey, thisScope);
        } else if (warningString) {
            return this.handleWarningString(warningString, rowKey, thisScope);
        }
        return true;
    }

    async handleInValidSnPnCombination(rowKey: number, thisScope: TcComponent): Promise<boolean> {
        const grid = (thisScope.tcLowerLevelGrid as any)();
        if (grid) {
            this.addClassToGridCells(grid, rowKey, ["llSerialNumber", "llPartNumber"], "tip-red-background");
        }
        let message = thisScope.getVariMessage('THE_FOLLOWING_COMBINATIONS_OF_SN_PN_ARE_NOT_ON_FILE') + " \n";
        await thisScope.showMessageBox(message, thisScope.enums.MESSAGE_DIALOG_BOX.OK);
        this.focusId = "llSerialNumber";
        return false;
    }

    async handleErrorString(errorString, rowKey: number, thisScope: TcComponent): Promise<boolean> {
        let invalidFields = "";
        let invalidFieldsArray: string[] = [];
        for (let key in errorString) {
            invalidFields += ", " + thisScope.getVariMessage(key);
            invalidFieldsArray.push(key);
        }
        invalidFields = invalidFields.slice(2);
        thisScope.warningMessage = thisScope.getVariMessage('FOLLOWING_FIELDS_ARE_INVALID') + invalidFields;
        const grid = (thisScope.tcLowerLevelGrid as any)();
        if (grid) {
            this.showFailedCellRed(invalidFieldsArray, rowKey, grid);
        }
        await thisScope.showMessageBox(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK);
        this.focusId = this.dataFieldMap[invalidFieldsArray[0]];
        return false;
    }

    async handleWarningString(warningString, rowKey: number, thisScope: TcComponent): Promise<boolean> {
        let notFoundFields = '';
        let notFoundFieldsArray: string[] = [];
        this.focusId = null;
        for (let key in warningString) {
            if (key == 'SN_PN_COMBO') {
                this.appendToWarningMessageYesNo(thisScope, 'THE_FOLLOWING_COMBINATIONS_OF_SN_PN_ARE_NOT_ON_FILE');
                this.focusId = this.focusId ?? 'llSerialNumber';
            } else if (key == 'THE_SHELF_LIFE_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION') {
                this.appendToWarningMessageYesNo(thisScope, key);
                this.focusId = this.focusId ?? 'shelfLifeExpiration';
            } else if (key == 'THE_SHELF_LIFE_WIP_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION') {
                this.appendToWarningMessageYesNo(thisScope, key);
                this.focusId = this.focusId ?? 'shelfLifeWipExpiration';
            } else {
                notFoundFields += ', ' + thisScope.getVariMessage(key);
                notFoundFieldsArray.push(key);
            }
        }
        if (notFoundFields.length) {
            notFoundFields = notFoundFields.slice(2);
            this.appendToWarningMessageYesNo(thisScope, 'FOLLOWING_FIELDS_ARE_NOT_FOUND');
            this.focusId = this.focusId ?? this.dataFieldMap[notFoundFieldsArray[0]];
            const currentMsg = typeof thisScope.warningMessageYesNo === 'function' ? (thisScope.warningMessageYesNo as any)() : thisScope.warningMessageYesNo;
            const updatedMsg = currentMsg.replace('%1%', notFoundFields);
            if (typeof thisScope.warningMessageYesNo === 'function') {
                (thisScope.warningMessageYesNo as any).set(updatedMsg);
            } else {
                thisScope.warningMessageYesNo = updatedMsg;
            }
            const grid = (thisScope.tcLowerLevelGrid as any)();
            if (grid) {
                this.showFailedCellYellow(notFoundFieldsArray, rowKey, grid);
            }
        } else {
            const currentMsg = typeof thisScope.warningMessageYesNo === 'function' ? (thisScope.warningMessageYesNo as any)() : thisScope.warningMessageYesNo;
            const updatedMsg = currentMsg + '\n' + thisScope.getVariMessage('DO_YOU_WISH_TO_CONTINUE');
            if (typeof thisScope.warningMessageYesNo === 'function') {
                (thisScope.warningMessageYesNo as any).set(updatedMsg);
            } else {
                thisScope.warningMessageYesNo = updatedMsg;
            }
        }
        const warningMsg = typeof thisScope.warningMessageYesNo === 'function' ? (thisScope.warningMessageYesNo as any)() : thisScope.warningMessageYesNo;
        const chocie = await thisScope.showMessageBox(warningMsg, thisScope.enums.MESSAGE_DIALOG_BOX.YESNO);
        return chocie == thisScope.enums.MESSAGE_DIALOG_BOX.YES;
    }

    appendToWarningMessageYesNo(thisScope: TcComponent, newMessage: string): void {
        const currentMsg = typeof thisScope.warningMessageYesNo === 'function' ? (thisScope.warningMessageYesNo as any)() : thisScope.warningMessageYesNo;
        let updatedMsg = currentMsg;
        if (currentMsg.length) {
            updatedMsg += '\n';
        }
        updatedMsg += thisScope.getVariMessage(newMessage);
        if (typeof thisScope.warningMessageYesNo === 'function') {
            (thisScope.warningMessageYesNo as any).set(updatedMsg);
        } else {
            thisScope.warningMessageYesNo = updatedMsg;
        }
    }

	addClassToGridCells(gridComponent: GridComponent, key: any, dataFields: string[], classToAdd: string): void {
		const gridInstance = gridComponent.getGridInstance();
		const index = gridInstance.getRowIndexByKey(key);
		for (const dataField of dataFields) {
			const cellElement = gridInstance.getCellElement(index, dataField);
			if (cellElement) {
				cellElement.classList.add(classToAdd);
			}
        }
    }

    showFailedCellRed(invalidFieldArrayList: string[], rowKey: number, tcLowerLevelGrid: GridComponent): void {
        const dataFields = invalidFieldArrayList.map(key => this.dataFieldMap[key]);
        this.addClassToGridCells(tcLowerLevelGrid, rowKey, dataFields, "tip-red-background");
    }

    showFailedCellYellow(notFoundFieldArrayList: string[], rowKey: number, tcLowerLevelGrid: GridComponent): void {
        const dataFields = notFoundFieldArrayList.map(x => this.dataFieldMap[x]);
        this.addClassToGridCells(tcLowerLevelGrid, rowKey, dataFields, "tip-yellow-background");
    }
 
    clearLowerLevelValidationFields(rowData: TcLowerLevel, thisScope: TcComponent): void {
        rowData.validateHeatCode = false;
        rowData.validateDateCode = false;
        rowData.validateTraceCode = false;
        rowData.validateLotCode = false;
        rowData.validateWorkOrder = false;
        rowData.validateSerialNumber = false;
        rowData.validatePartNumber = false;
        rowData.validateReceiverNumber = false;
        rowData.validateInventoryItemNumber = false;
        const warningMsg = typeof thisScope.warningMessageYesNo === 'function' ? (thisScope.warningMessageYesNo as any)() : thisScope.warningMessageYesNo;
        if (warningMsg.includes(thisScope.getVariMessage('THE_SHELF_LIFE_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION'))) {
            rowData.validateShelfLifeExpire = false;
        }
        if (warningMsg.includes(thisScope.getVariMessage('THE_SHELF_LIFE_WIP_EXPIRATION_DATE_ENTERED_IS_PAST_EXPIRATION'))) {
            rowData.validateShelfLifeWipExpire = false;
        }
    }

    async validateChanges(thisScope: TcComponent): Promise<boolean> {
        let shouldContinue = true;
        let rows = [];
        thisScope.domain.tcLowerLevelList().forEach(element => {
            if ((element.isInserted || element.isModified) && !thisScope.canIgnoreLowerLevel(element.llComponentType)) {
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
        });

        //JPC 7/29/16 ID#32909 call server(rows)  validateLowerLevel() Pass down the rows that need to be validated.
        let qryParms: ValidateLowerLevelRequestDTO = { "lowerConfigurationList": rows };
        qryParms = this.mergeWithCommonData(qryParms);
        let result = await firstValueFrom(this.validateLowerLevel(qryParms));

        for (const row of result.llCheckRows ?? []) {
            shouldContinue = await this.checkDupCount(row.ulLlDupCheckResponseDTO, row.lowerConfigurationRecord, thisScope);
            if (!shouldContinue) {
                return false;
            }
        }

        if (result.lowerLevelRowValidationResponseDTO && !result.lowerLevelRowValidationResponseDTO.isValid) {
            let errors = JSON.parse(result.lowerLevelRowValidationResponseDTO.invalidFieldMessage);
            let warning = JSON.parse(result.lowerLevelRowValidationResponseDTO.notFoundFieldMessage);
            let inValidSnPnCombination = JSON.parse(result.lowerLevelRowValidationResponseDTO.notValidSnPnCombination);
            shouldContinue = await this.handleErrorAndWarnings(errors, warning, inValidSnPnCombination, null, thisScope);
        }

        if (shouldContinue && result.message && result.messageType == "ERROR") {
            shouldContinue = false;
            thisScope.warningMessage = "Cannot Complete this Configuration: " + result.message;
            thisScope.showMessageBox(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK);
        }

        return shouldContinue;
    }

    //Merge in the work order, business unit and master business unit.
    mergeWithCommonData ( data ) {
        return lodash.merge( {}, this.angularDataService.getUser().getUserData(), data );
    }

    validateConfigAfterChange(thisScope: TcComponent): boolean {
        if (thisScope.domain.snSetup.validateConfigAfterChange != 'T') {
            return true;
        }
        let list = thisScope.domain.tcLowerLevelList().filter(element => !thisScope.canIgnoreLowerLevel(element.llComponentType));
        return this.validateTraceByFields(thisScope, list) && this.validateRevDiffernce(thisScope, list) && this.validateSoftwareReq(thisScope, list);
    }
 
    validateTraceByFields(thisScope: TcComponent, lowerLevelList: TcLowerLevel[]): boolean {
        let traceByList: string[] = [];
        let cellToFocus: TipPair<number, string>;
        lowerLevelList.forEach(element => {
            if (element.llSupplyType == 'Bulk' || !element.isModified && !element.isInserted) {
                return;
            }
            if (thisScope.snSetupObj.cnfgLSnValidate == 'V' && element.traceBySerialNumber == 'T' && isNullOrEmpty(element.llSerialNumber)) {
                let traceby = element.llPartNumber + ': ' + thisScope.getVariMessage('TRACE_BY_SERIAL_NUMBER');
                traceByList.push(traceby);
                cellToFocus = cellToFocus ?? {left: element.id, right: 'llSerialNumber'};
            }
            if (thisScope.snSetupObj.lotCodeValidate == 'V' && element.traceByLotCode == 'T' && isNullOrEmpty(element.lotCode)) {
                let traceby = element.llPartNumber + ': ' + thisScope.getVariMessage('TRACE_BY_LOT_CODE');
                traceByList.push(traceby);
                cellToFocus = cellToFocus ?? {left: element.id, right: 'lotCode'};
            }
            if (thisScope.snSetupObj.dateCodeValidate == 'V' && element.traceByDateCode == 'T' && isNullOrEmpty(element.dateCode)) {
                let traceby = element.llPartNumber + ': ' + thisScope.getVariMessage('TRACE_BY_DATE_CODE');
                traceByList.push(traceby);
                cellToFocus = cellToFocus ?? {left: element.id, right: 'dateCode'};
            }
            if (thisScope.snSetupObj.receiverValidate == 'V' && element.traceByReceiverNumber == 'T' && isNullOrEmpty(element.receiverNumber)) {
                let traceby = element.llPartNumber + ': ' + thisScope.getVariMessage('TRACE_BY_RECEIVER_NUMBER');
                traceByList.push(traceby);
                cellToFocus = cellToFocus ?? {left: element.id, right: 'receiverNumber'};
            }
            if (thisScope.snSetupObj.heatCodeValidate == 'V' && element.traceByHeatCode == 'T' && isNullOrEmpty(element.heatCode)) {
                let traceby = element.llPartNumber + ': ' + thisScope.getVariMessage('TRACE_BY_HEAT_CODE');
                traceByList.push(traceby);
                cellToFocus = cellToFocus ?? {left: element.id, right: 'heatCode'};
            }
            if (thisScope.snSetupObj.traceCodeValidate == 'V' && element.traceByTraceCode == 'T' && isNullOrEmpty(element.traceCode)) {
                let traceby = element.llPartNumber + ': ' + thisScope.getVariMessage('TRACE_BY_TRACE_CODE');
                traceByList.push(traceby);
                cellToFocus = cellToFocus ?? {left: element.id, right: 'traceCode'};
            }
            if (thisScope.snSetupObj.lowerWorkOrderValidate == 'V' && element.traceByWorkOrder == 'T' && isNullOrEmpty(element.workOrder)) {
                let traceby = element.llPartNumber + ': ' + thisScope.getVariMessage('TRACE_BY_WORK_ORDER');
                traceByList.push(traceby);
                cellToFocus = cellToFocus ?? {left: element.id, right: 'workOrder'};
            }
            if (thisScope.snSetupObj.shelfLifeExpireValidate == 'V' && element.traceByShelfLife == 'T' && isNullOrEmpty(element.shelfLifeExpiration)) {
                let traceby = element.llPartNumber + ': ' + thisScope.getVariMessage('TRACE_BY_SHELF_LIFE');
                traceByList.push(traceby);
                cellToFocus = cellToFocus ?? {left: element.id, right: 'shelfLifeExpiration'};
            }
            if (thisScope.snSetupObj.inventoryItemNumberValidate == 'V' && element.traceByInventoryItemNumber == 'T' && isNullOrEmpty(element.inventoryItemNumber)) {
                let traceby = element.llPartNumber + ': ' + thisScope.getVariMessage('TRACE_BY_INVENTORY_ITEM_NUMBER');
                traceByList.push(traceby);
                cellToFocus = cellToFocus ?? {left: element.id, right: 'inventoryItemNumber'};
            }
        });
        if (traceByList.length == 0) {
            return true;
        }
        thisScope.warningMessage = thisScope.getVariMessage('TC_REQUIRED_ASSOCIATED_FIELD');
        thisScope.warningMessage += '\n\n';
        for (let item of traceByList) {
            thisScope.warningMessage += '    - ' + item + '\n';
        }
        thisScope.showMessageBox(thisScope.warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
            const grid = (thisScope.tcLowerLevelGrid as any)();
            if (grid) {
                grid.setFocusAndEditCell(cellToFocus.left, cellToFocus.right);
            }
        });
        return false;
    }

    validateRevDiffernce(thisScope: TcComponent, lowerLevelList: TcLowerLevel[]): boolean {
        if (thisScope.snSetupObj.activateRevDiffCheck != 'T') {
            return true;
        }
        let partNumberList: string[] = [];
        let firstFailedRowKey: number;
        lowerLevelList.forEach(element => {
            if (element.llSupplyType == 'Bulk') {
                return;
            }
            if (element.allowRevDifference == 'F') {
                let llDesignRevision = isNullOrEmptyString(element.llDesignRevision) ? null : element.llDesignRevision;
                let llPartRevision = isNullOrEmptyString(element.llPartRevision) ? null : element.llPartRevision;
                if (llDesignRevision != llPartRevision) {
                    partNumberList.push(element.llPartNumber);
                    firstFailedRowKey = firstFailedRowKey ?? element.id;
                }
            }
        });
        if (partNumberList.length == 0) {
            return true;
        }
        let warningMessage = thisScope.getVariMessage('DESIGN_AND_BUILD_REV_MISMATCH');
        warningMessage = warningMessage.replace('%1%', partNumberList.toString());
        thisScope.showMessageBox(warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
            const grid = (thisScope.tcLowerLevelGrid as any)();
            if (grid) {
                grid.getGridInstance().selectRows([firstFailedRowKey], false);
            }
        });
        return false;
    }

    validateSoftwareReq (thisScope: TcComponent, lowerLevelList: TcLowerLevel[]): boolean {
            let partNumberList: string[] = [];
            let firstFailedRowKey: number;
            lowerLevelList.forEach(element => {
                if (element.llSupplyType == 'Bulk' || !element.isModified && !element.isInserted) {
                    return;
                }
                if (element.softwareRequired == 'T' && 
                    (isNullOrEmptyString(element.softwareCscName) || isNullOrEmptyString(element.softwareVersion))) {
                    partNumberList.push(element.llPartNumber);
                    firstFailedRowKey = firstFailedRowKey ?? element.id;
                }
            });
            if (partNumberList.length == 0) {
                return true;
            }
            let warningMessage = thisScope.getVariMessage('TC_SOFTWARE_NAME_AND_VERSION_REQUIRED');
            warningMessage = warningMessage.replace('%1%', partNumberList.toString());
            thisScope.showMessageBox(warningMessage, thisScope.enums.MESSAGE_DIALOG_BOX.OK).then(()=> {
                const grid = (thisScope.tcLowerLevelGrid as any)();
                if (grid) {
                    grid.getGridInstance().selectRows([firstFailedRowKey], false);
                }
            });
            return false;
    }

    evaluateReceiver(lowerRecord: TcLowerLevel, thisScope: TcComponent): void {
        thisScope.evaluatedLowerRecord = lowerRecord;
        if (thisScope.evaluatedLowerRecord.traceBySerialNumber == 'F' && thisScope.evaluatedLowerRecord.traceByLotCode == 'F' && 
            thisScope.evaluatedLowerRecord.traceByInventoryItemNumber == 'F') {
            this.resolveRowUpdatingFunc(thisScope, thisScope.evaluatedLowerRecord);
            return;
        }
        if (!thisScope.evaluatedLowerRecord.receiverNumber) {
            thisScope.clearTraceability(thisScope.evaluatedLowerRecord, true);
            this.resolveRowUpdatingFunc(thisScope, thisScope.evaluatedLowerRecord);
        } else if (thisScope.evaluatedLowerRecord.traceBySerialNumber == 'T' && thisScope.evaluatedLowerRecord.llSerialNumber) {
            thisScope.tipRiTraceSelectComponent.loadComponent().then(element => {
                element.openRiTraceSelect(thisScope.evaluatedLowerRecord.llPartNumber, thisScope.evaluatedLowerRecord.receiverNumber, 
                    'beginningSn', thisScope.evaluatedLowerRecord.llSerialNumber);
            });
        } else if (thisScope.evaluatedLowerRecord.traceByInventoryItemNumber == 'T' && thisScope.evaluatedLowerRecord.inventoryItemNumber) {
            thisScope.tipRiTraceSelectComponent.loadComponent().then(element => {
                element.openRiTraceSelect(thisScope.evaluatedLowerRecord.llPartNumber, thisScope.evaluatedLowerRecord.receiverNumber, 
                    'inventoryItemNumber', thisScope.evaluatedLowerRecord.inventoryItemNumber);
            });
        } else if (thisScope.evaluatedLowerRecord.traceByLotCode == 'T' && thisScope.evaluatedLowerRecord.lotCode) {
            thisScope.tipRiTraceSelectComponent.loadComponent().then(element => {
                element.openRiTraceSelect(thisScope.evaluatedLowerRecord.llPartNumber, thisScope.evaluatedLowerRecord.receiverNumber, 
                    'lotCode', thisScope.evaluatedLowerRecord.lotCode);
            });
        } else if (thisScope.userData.businessUnitObj.usePickListCreateConfig == 'T') {
            thisScope.showMessageBox('RECEIVER_CANNOT_BE_ENTERED_NO_PICKLIST', thisScope.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.editReceiverNumber(thisScope);
            });
        } else if (thisScope.userData.businessUnitObj.materialTransaction == 'T') {
            thisScope.showMessageBox('RECEIVER_CANNOT_BE_ENTERED_NO_MATERIAL_TRANSACTION', thisScope.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.editReceiverNumber(thisScope);
            });
        } else {
            thisScope.tipRiTraceSelectComponent.loadComponent().then(element => {
                element.openRiTraceSelect(thisScope.evaluatedLowerRecord.llPartNumber, thisScope.evaluatedLowerRecord.receiverNumber);
            });
        }
    }

    editReceiverNumber(thisScope: TcComponent): void {
        thisScope.evaluatedLowerRecord.receiverNumber = thisScope.oldTcLowerLevel.receiverNumber;
        const grid = (thisScope.tcLowerLevelGrid as any)();
        if (grid) {
            grid.setFocusAndEditCell(thisScope.evaluatedLowerRecord.id, "receiverNumber");
        }
        this.rejectRowUpdatingFunc();
    }

    riTraceSelectGridClickOK(selectedRiTransact: RiTransact, thisScope: TcComponent): void {
        if (selectedRiTransact) {
            this.setTraceableFields(selectedRiTransact, thisScope.evaluatedLowerRecord);
            this.resolveRowUpdatingFunc(thisScope, thisScope.evaluatedLowerRecord);
        } else {
            thisScope.showMessageBox('RECEIVER_IS_NOT_TRACEABLE', thisScope.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                this.takeActionForInvalidReceiver(choice == thisScope.enums.MESSAGE_DIALOG_BOX.NO, thisScope);
            });
        }
    }

    setTraceableFields(selectedRiTransact: RiTransact, lowerLevel: TcLowerLevel): void {
        lowerLevel.lotCode = selectedRiTransact.lotCode;
        lowerLevel.llSerialNumber = selectedRiTransact.beginningSn;
        lowerLevel.dateCode = selectedRiTransact.dateCode;
        lowerLevel.heatCode = selectedRiTransact.heatCode;
        lowerLevel.traceCode = selectedRiTransact.traceCode;
        lowerLevel.inventoryItemNumber = selectedRiTransact.inventoryItemNumber;
        lowerLevel.container = selectedRiTransact.container;
        lowerLevel.shelfLifeExpiration = selectedRiTransact.shelfLifeExpire;
        lowerLevel.shelfLifeWipExpiration = null;
    }

    riTraceSelectGridClickCancel(isRevertRequired: boolean, thisScope: TcComponent): void {
        this.takeActionForInvalidReceiver(isRevertRequired, thisScope);
    }

    takeActionForInvalidReceiver(isRevertRequired: boolean, thisScope: TcComponent): void {
        if (isRevertRequired) {
            this.editReceiverNumber(thisScope);
        } else {
            this.resolveRowUpdatingFunc(thisScope, thisScope.evaluatedLowerRecord);
        }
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
            },
            {
				"id":	'tcDetailGrid104',
                "alignment": "center",
                "dataField": 'ulRev',
                "caption":   lang['BOM_REVISION']
            },
            {
				"id":	'tcDetailGrid105',
                "alignment": "center",
                "dataField": 'dateModified',
                "caption":   lang['DATE_MODIFIED'],
                "dataType":  'datetime'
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

    getWorkOrderForPNSN(params: SfeFindWorkOrderListRequestDTO): Observable<SfeFindWorkOrderListResponseDTO> {
   
       return this.angularDataService.findWorkOrderList(params);
    }

    getWorkOrderDetails(params: WorkOrderQueryRequestDTO) {
        return this.angularDataService.getWOQueryResult(params).pipe(map(response => response.body));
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

