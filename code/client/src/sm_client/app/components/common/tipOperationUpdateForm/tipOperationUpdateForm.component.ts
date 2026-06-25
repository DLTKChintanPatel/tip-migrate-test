import { AfterViewInit, Component, ElementRef, OnInit, ViewChild, input, signal } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO } from 'src/sm_client/app/common/dataservice/dto/openWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO.model';
import { OpenWOWaitingOperationRoutingRecordResponseDTO } from 'src/sm_client/app/common/dataservice/dto/openWOWaitingOperationRoutingRecordResponseDTO.model';
import { RouteCodeTemplateResponseDTO } from 'src/sm_client/app/common/dataservice/dto/routeCodeTemplateResponseDTO.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { TipOperationUpdateFormService } from './tipOperationUpdateForm.service';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { RouteCodeTemplateListUpdateDTO } from 'src/sm_client/app/common/dataservice/dto/routeCodeTemplateListUpdateDTO.model';
import { GOperation } from 'src/sm_client/app/common/dataservice/domain/gOperation.model';
import {Enums} from '../enums-angular';

@Component({
  selector: 'tip-operation-update-form',
  templateUrl: './tipOperationUpdateForm.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule
    ]
})
export class TipOperationUpdateFormComponent implements OnInit, AfterViewInit {

  lang = input<any>();
  @ViewChild('operationUpdateFormWarningModal', { static: false }) operationUpdateFormWarningModal: ElementRef;
  @ViewChild('updateOperationCodeModal', { static: false }) updateOperationCodeModal: ElementRef;
  @ViewChild('operationCodeNoChangesWarningModal', { static: false }) operationCodeNoChangesWarningModal: ElementRef;
  
  angularDataService: AngularDataService;
  enums: Enums;
  warningMessage : string;
  tipOperationUpdateFormService: TipOperationUpdateFormService;
  isFromMfgPlan: boolean;
  operationCode: string;
  businessUnit: string; 
  operationRecord: GOperation;
  routeCodeOrOpenWOUpdated: boolean;

  openWorkOrderListGridConfig = signal<any>(null);
  openWorkOrderListGridContainer:string;
  openWorkOrderListGenericName: string;
  openWorkOrderListGridCanEdit : boolean;
  openWorkOrderGridHelper: GridHelper;
  openWorkOrderListGridData = signal<OpenWOWaitingOperationRoutingRecordResponseDTO[]>([]);
  @ViewChild(GridComponent) openWorkOrderDataGrid: GridComponent;

  routeCodeTemplateListGridConfig = signal<any>(null);
  routeCodeTemplateListGridContainer: string;
  routeCodeTemplateListGenericName: string;
  routeCodeTemplateListGridCanEdit: boolean;
  routeCodeTemplateGridHelper: GridHelper;
  routeCodeTemplateListGridData = signal<RouteCodeTemplateResponseDTO[]>([]);
  @ViewChild(GridComponent) routeCodeTemplateDataGrid: GridComponent;

  constructor(tipOperationUpdateFormService: TipOperationUpdateFormService, angularDataService: AngularDataService) {
    this.angularDataService = angularDataService;
    this.tipOperationUpdateFormService = tipOperationUpdateFormService;
    this.enums = new Enums();
    this.routeCodeTemplateListGridCanEdit = true;
    this.openWorkOrderListGridCanEdit = true;
    this.isFromMfgPlan = false;
  }

  ngOnInit(): void {
    this.routeCodeTemplateListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.ROUTE_CODE_TEMPLATE_CONTAINER;
    this.routeCodeTemplateListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.ROUTE_CODE_TEMPLATE_GENERIC_NAME;
    this.openWorkOrderListGridContainer = this.enums.GRID_CONTAINERS_GENERIC_NAMES.OPEN_WORK_ORDER_CONTAINER;
    this.openWorkOrderListGenericName = this.enums.GRID_CONTAINERS_GENERIC_NAMES.OPEN_WORK_ORDER_GENERIC_NAME;
  }

  ngAfterViewInit(): void {
    this.openWorkOrderGridHelper = new GridHelper(this.angularDataService, this.openWorkOrderListGridContainer, this.openWorkOrderListGenericName, this.openWorkOrderDataGrid.getGridInstance());
    this.routeCodeTemplateGridHelper = new GridHelper(this.angularDataService, this.routeCodeTemplateListGridContainer, this.routeCodeTemplateListGenericName, this.routeCodeTemplateDataGrid.getGridInstance());
  }

  getRouteCodeRemplateAndOpenWOWaitingOperationRouting () {
    let params: OpenWOWaitingOperationRoutingRecordAndRouteCodeTemplateRequestDTO = {
        "operationCode": this.operationCode,
        "businessUnit":  this.businessUnit
    };
    this.tipOperationUpdateFormService.getRouteCodeRemplateAndOpenWOWaitingOperationRouting( params ).subscribe( data =>{
        if ( data.message ) {
            this.warningMessage = data.message;
            this.showOperationUpdateFormWarningModal();
        } else {
            if ( data.openWOWaitingOperationRoutingList && !this.isFromMfgPlan) {
                this.openWorkOrderListGridData.set(data.openWOWaitingOperationRoutingList);
            } else {
                this.openWorkOrderListGridData.set([]);
            }
            if ( data.routeCodeTemplateList ) {
                this.routeCodeTemplateListGridData.set(data.routeCodeTemplateList);
            } else {
                this.routeCodeTemplateListGridData.set([]);
            }

            if ( this.openWorkOrderListGridData().length > 0 || this.routeCodeTemplateListGridData().length > 0 ) {
                this.openWorkOrderListGridConfig.set(this.getOpenWorkOrderGridConfig());
                this.routeCodeTemplateListGridConfig.set(this.getRouteCodeGridConfig());
                this.showUpdateOperationCodeModal();
            }
        }
    } );
  }

  getOpenWorkOrderGridConfig() {
      let gridConfig = GridComponent.getGridDefaultConfig(this.openWorkOrderListGridContainer);
      gridConfig.columns = this.getOpenWoListGridColumns();
      gridConfig.columnAutoWidth = true;
      // gridConfig.bindingOptions = {
      //     "dataSource": 'vm.results',
      //     // 'editing.allowUpdating': 'vm.gridcanedit',
      //     // 'editing.allowAdding': false,
      // };
      gridConfig.wordWrapEnabled = true;
      gridConfig.export = {
          "enabled": true
      };
      gridConfig.editing = {
          "mode":          'cell',
          "allowUpdating": this.openWorkOrderListGridCanEdit
      };
      gridConfig.scrolling = {
          "mode": 'virtual'
      };
      gridConfig.height = 300;
      gridConfig.onEditingStart = ( e ) => {
          // TODO: Fix hlog usage - $log.info( 'onEditingStart', e );
          e.cancel = true;
          if ( e.data.updated == "F" || e.data.updated == false ) {
              e.cancel = false;
          }
      };
      gridConfig.onRowClick = ( e ) => {
          // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
      };
      gridConfig.stateStoring = this.openWorkOrderGridHelper.initGridStateStoring();
      gridConfig.toolbar = this.openWorkOrderGridHelper.getToolBarConfig(gridConfig.columns);
      return gridConfig;
  }

  getOpenWoListGridColumns() {
    let columns: Array<TipGridColumn> = [
        {
            "alignment":          'center',
            "dataField":          'selected',
            "caption":            this.lang()?.SELECTED,
            "dataType":           'boolean',
            "calculateCellValue": function (data) {
                let cellvalue = (data.selected == 'T' || data.selected == true) ? true : false;
                return cellvalue;
            },
           "setCellValue": function (rowData, value, currentRowData) {
                var newValue = (value == true ? 'T' : 'F') ;
                this.defaultSetCellValue(rowData, newValue, currentRowData);
            },
            "allowEditing": true
        },
        {
            "alignment":          'center',
            "dataField":          'updated',
            "caption":            this.lang()?.UPDATED,
            "calculateCellValue": function (data) {
                let cellvalue = (data.updated == 'T' || data.updated == true) ? true : false;
                return cellvalue;
            },
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'workOrder',
            "caption":      this.lang()?.WORK_ORDER,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'partNumber',
            "caption":      this.lang()?.PART_NUMBER,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'auditTrailRevision',  // TFS-2506375: Renamed from routeRev to match backend
            "caption":      this.lang()?.AUDIT_TRAIL_REVISION,  // TFS-2506375: Updated caption from ROUTE_REVISION
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'stepOrder',
            "caption":      this.lang()?.STEP_ORDER,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'stepOrderDesc',
            "caption":      this.lang()?.STEP_ORDER_DESC,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'stepOrderSub',
            "caption":      this.lang()?.STEP_ORDER_SUB,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'businessUnit',
            "caption":      this.lang()?.BUSINESS_UNIT,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'operationCode',
            "caption":      this.lang()?.OPERATION_CODE,
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'launchExternalType',
            "caption":      this.lang()?.LAUNCH_EXTERNAL_TYPE,
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'opControlInspection',
            "caption":            this.lang()?.OP_CONTROL_INSPECTION,
            "calculateCellValue": function (data) {
                let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                return cellvalue;
            },
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'opControlManufacturing',
            "caption":            this.lang()?.OP_CONTROL_MANUFACTURING,
            "calculateCellValue": function (data) {
                let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                return cellvalue;
            },
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'opControlOsp',
            "caption":            this.lang()?.OP_CONTROL_OSP,
            "calculateCellValue": function (data) {
                let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                return cellvalue;
            },
            "allowEditing": false
        },
        {
            "alignment":          'center',
            "dataField":          'reworkStep',
            "caption":            this.lang()?.REWORK_STEP,
            "calculateCellValue": function (data) {
                let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                return cellvalue;
            },
            "allowEditing": false
        },
        {
            "alignment":    'center',
            "dataField":    'opcodeRevision',
            "caption":      this.lang()?.OPERATION_CODE_REVISION,
            "allowEditing": false,
            "visible":      false
        }
    ];
    return columns;
  }

  getRouteCodeGridConfig() {
    let gridConfig = GridComponent.getGridDefaultConfig(this.routeCodeTemplateListGridContainer);
    gridConfig.columns = this.getRouteCodeListGridColumns();
    // gridConfig.bindingOptions = {
    //     "dataSource": 'vm.results',
    //     // 'editing.allowUpdating': 'vm.gridcanedit',
    //     // 'editing.allowAdding': false,
    // };
    gridConfig.columnAutoWidth = true;
    gridConfig.wordWrapEnabled = true;
    gridConfig.export = {
        "enabled": true
    };
    gridConfig.scrolling = {
        "mode": 'virtual'
    };
    gridConfig.editing = {
        "mode":          'cell',
        "allowUpdating": this.routeCodeTemplateListGridCanEdit
    };
    gridConfig.height = 300;
    gridConfig.onEditingStart = ( e ) => {
        // TODO: Fix hlog usage - $log.info( 'onEditingStart', e );
        e.cancel = true;
        if ( e.data.updated == "F" || e.data.updated == false ) {
            e.cancel = false;
        }
    };
    gridConfig.onRowClick = ( e ) => {
        // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
    };
    gridConfig.stateStoring = this.routeCodeTemplateGridHelper.initGridStateStoring();
    gridConfig.toolbar = this.routeCodeTemplateGridHelper.getToolBarConfig(gridConfig.columns);
    return gridConfig;
  }

  getRouteCodeListGridColumns() {
    let columns: Array<TipGridColumn> = [
      {
          "alignment":          'center',
          "dataField":          'selected',
          "caption":            this.lang()?.SELECTED,
          "dataType":           'boolean',
          "calculateCellValue": function (data) {
              let cellvalue = (data.selected == 'T' || data.selected == true) ? true : false;
              return cellvalue;
          },
            "setCellValue": function (rowData, value, currentRowData) {
                var newValue = (value == true ? 'T' : 'F');
                this.defaultSetCellValue(rowData, newValue, currentRowData);
            },
          "allowEditing": true
      },
      {
          "alignment":          'center',
          "dataField":          'updated',
          "caption":            this.lang()?.UPDATED,
          "calculateCellValue": function (data) {
              let cellvalue = (data.updated == 'T' || data.updated == true) ? true : false;
              return cellvalue;
          },
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'routeCode',
          "caption":      this.lang()?.ROUTE_CODE,
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'routeDesc',
          "caption":      this.lang()?.ROUTE_DESC,
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'auditTrailRevision',  // TFS-2506375: Renamed from routeRev to match backend
          "caption":      this.lang()?.AUDIT_TRAIL_REVISION,  // TFS-2506375: Updated caption from ROUTE_REVISION
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'routeNumber',
          "caption":      this.lang()?.ROUTE_NUMBER,
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'stepOrder',
          "caption":      this.lang()?.STEP_ORDER,
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'stepOrderDesc',
          "caption":      this.lang()?.STEP_ORDER_DESC,
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'stepOrderSub',
          "caption":      this.lang()?.STEP_ORDER_SUB,
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'businessUnit',
          "caption":      this.lang()?.BUSINESS_UNIT,
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'operationCode',
          "caption":      this.lang()?.OPERATION_CODE,
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'launchExternalType',
          "caption":      this.lang()?.LAUNCH_EXTERNAL_TYPE,
          "allowEditing": false
      },
      {
          "alignment":          'center',
          "dataField":          'opControlInspection',
          "caption":            this.lang()?.OP_CONTROL_INSPECTION,
          "calculateCellValue": function (data) {
              let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
              return cellvalue;
          },
          "allowEditing": false
      },
      {
          "alignment":          'center',
          "dataField":          'opControlManufacturing',
          "caption":            this.lang()?.OP_CONTROL_MANUFACTURING,
          "calculateCellValue": function (data) {
              let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
              return cellvalue;
          },
          "allowEditing": false
      },
      {
          "alignment":          'center',
          "dataField":          'opControlOsp',
          "caption":            this.lang()?.OP_CONTROL_OSP,
          "calculateCellValue": function (data) {
              let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
              return cellvalue;
          },
          "allowEditing": false
      },
      {
          "alignment":          'center',
          "dataField":          'reworkStep',
          "caption":            this.lang()?.REWORK_STEP,
          "calculateCellValue": function (data) {
              let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
              return cellvalue;
          },
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'planNumber',
          "caption":      this.lang()?.PLAN_NUMBER,
          "allowEditing": false
      },
      {
          "alignment":    'center',
          "dataField":    'planRevision',
          "caption":      this.lang()?.PLAN_REVISION,
          "allowEditing": false
      }
    ];
    return columns;
  }

  routeCodeTemplateSelectAll () {
    this.routeCodeTemplateListGridData.update(list => {
        list.forEach(obj => { obj.selected = "T"; });
        return [...list];
    });
  }

  routeCodeTemplateUnselectAll () {
      this.routeCodeTemplateListGridData.update(list => {
          list.forEach(obj => { obj.selected = "F"; });
          return [...list];
      });
  }

  updateRouteCodeTemplateList () {
    let params: RouteCodeTemplateListUpdateDTO = {
        "routeCodeTemplateList": [],
        "operationRecord":       this.operationRecord
    };
    let arrayOfSelectedRowIndexes = [];
    const routeCodeTemplateList = this.routeCodeTemplateListGridData();
    for ( let i = 0; i < routeCodeTemplateList.length;i++ ) {
        // Check for both string "T" and boolean true to handle different grid state formats
        if ( routeCodeTemplateList[i].selected == "T" || (routeCodeTemplateList[i].selected as any) === true) {
            params.routeCodeTemplateList.push( routeCodeTemplateList[i] );
            arrayOfSelectedRowIndexes.push( i );
        }
    }
    let numberOfSelectedRecords = params.routeCodeTemplateList.length;
    if ( numberOfSelectedRecords > 0 ) {
        this.tipOperationUpdateFormService.updateRouteCodeTemplateList( params ).subscribe( data =>{
            if ( data.message ) {
                this.hideUpdateOperationCodeModal();
                this.warningMessage = data.message;
                this.showOperationUpdateFormWarningModal();
            } else {
                if ( data.routeCodeTemplateList ) {
                    const updatedRouteCodeTemplateList = data.routeCodeTemplateList;
                    this.routeCodeOrOpenWOUpdated = true;
                    for ( let i = 0 ;i < arrayOfSelectedRowIndexes.length;i++ ) {
                        updatedRouteCodeTemplateList[arrayOfSelectedRowIndexes[i]].selected = "T";
                        updatedRouteCodeTemplateList[arrayOfSelectedRowIndexes[i]].updated = "T";
                    }
                    this.routeCodeTemplateListGridData.set(updatedRouteCodeTemplateList);
                }
            }
        } );
    } else {
        this.hideUpdateOperationCodeModal();
        this.warningMessage = this.lang()?.NO_DATA_SELECTED_TO_UPDATE;
        this.showOperationUpdateFormWarningModal();
    }
  }

  //Open WO updating

  openWOSelectAll () {
    this.openWorkOrderListGridData.update(list => {
        list.forEach(obj => { obj.selected = "T"; });
        return [...list];
    });
  }

  openWOUnselectAll () {
    this.openWorkOrderListGridData.update(list => {
        list.forEach(obj => { obj.selected = "F"; });
        return [...list];
    });
  }

  updateOpenWOWithOperationRoutingRecords () {
      let params = {
          "openWOWaitingOperationRoutingList": [],
          "operationRecord":                   this.operationRecord
      };
      let arrayOfSelectedRowIndexes = [];
      const openWOWaitingOperationRoutingList = this.openWorkOrderListGridData();
      for ( let i = 0; i < openWOWaitingOperationRoutingList.length;i++ ) {
          // Check for both string "T" and boolean true to handle different grid state formats
          // Also check updated status with both string "F" and boolean false
          if ( ( openWOWaitingOperationRoutingList[i].selected == "T" || (openWOWaitingOperationRoutingList[i].selected as any) === true) &&
               ( openWOWaitingOperationRoutingList[i].updated == "F" || (openWOWaitingOperationRoutingList[i].updated as any) === false) ) {
              params.openWOWaitingOperationRoutingList.push( openWOWaitingOperationRoutingList[i] );
              arrayOfSelectedRowIndexes.push( i );
          }
      }
      let numberOfSelectedRecords = params.openWOWaitingOperationRoutingList.length;
      if ( numberOfSelectedRecords > 0 ) {
          this.tipOperationUpdateFormService.updateOpenWOWithOperationRoutingRecords( params ).subscribe( data =>{
              if ( data.message ) {
                  this.hideUpdateOperationCodeModal();
                  this.warningMessage = data.message;
                  this.showOperationUpdateFormWarningModal();
              } else {
                  if ( data.openWOWaitingOperationRoutingList ) {
                      const updatedOpenWOWaitingOperationRoutingList = data.openWOWaitingOperationRoutingList;
                      this.routeCodeOrOpenWOUpdated = true;
                      for ( let i = 0 ;i < arrayOfSelectedRowIndexes.length;i++ ) {
                          updatedOpenWOWaitingOperationRoutingList[arrayOfSelectedRowIndexes[i]].selected = "T";
                          updatedOpenWOWaitingOperationRoutingList[arrayOfSelectedRowIndexes[i]].updated = "T";
                      }
                      this.openWorkOrderListGridData.set(updatedOpenWOWaitingOperationRoutingList);
                  }
              }
          } );
      } else {
          this.hideUpdateOperationCodeModal();
          this.warningMessage = this.lang()?.NO_DATA_SELECTED_TO_UPDATE;
          this.showOperationUpdateFormWarningModal();
      }
  }

  clickOkUpdateOperationCodeModal () {
    if ( !this.routeCodeOrOpenWOUpdated ) {
        this.warningMessage = this.lang()?.NO_CHANGES_HAVE_BEEN_APPLIED_DO_YOU_WISH_TO_LEAVE;
        this.hideUpdateOperationCodeModal();
        this.showOperationUpdateFormWarningModal();
    } else {
        this.hideUpdateOperationCodeModal();
    }
  }

  noChangesWarningModalClickNo () {
      this.hideOperationCodeNoChangesWarningModal() ;
      this.showUpdateOperationCodeModal();
  }

  warningModalClickOk () {
    if ( this.warningMessage == this.lang()?.NO_DATA_SELECTED_TO_UPDATE ) {
        this.hideOperationCodeNoChangesWarningModal();
        this.showUpdateOperationCodeModal();
    }
  }

  showOperationUpdateFormWarningModal() {
    ($(this.operationUpdateFormWarningModal.nativeElement) as any).modal('show');
  }

  hideOperationUpdateFormWarningModal() {
    ($(this.operationUpdateFormWarningModal.nativeElement) as any).modal('hide');
  }

  showUpdateOperationCodeModal() {
    ($(this.updateOperationCodeModal.nativeElement) as any).modal('show');
  }

  hideUpdateOperationCodeModal() {
    ($(this.updateOperationCodeModal.nativeElement) as any).modal('hide');
  }

  showOperationCodeNoChangesWarningModal() {
    ($(this.operationCodeNoChangesWarningModal.nativeElement) as any).modal('show');
  }

  hideOperationCodeNoChangesWarningModal() {
    ($(this.operationCodeNoChangesWarningModal.nativeElement) as any).modal('hide');
  }

  openOperationUpdateForm (params) {
    this.isFromMfgPlan = params.isFromMfgPlan;
    this.setup(params);
    this.getRouteCodeRemplateAndOpenWOWaitingOperationRouting();
  }
  
  setup (params) { 
      this.routeCodeOrOpenWOUpdated = false;
      this.operationCode = params.operationRecord.operationCode;
      this.businessUnit = params.operationRecord.businessUnit;
      this.operationRecord = params.operationRecord;
  }
}
