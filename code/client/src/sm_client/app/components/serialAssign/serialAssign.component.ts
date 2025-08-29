// LINT_TAG 8CD0D691F13537CF248BD5E80EE449C49AF2396D4279BE147F9539CEABB7DED
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import BaseComponentController from '../baseComponent.controller';
import { SerialAssignDomain } from './serialAssign.domain';
import { SerialAssignService } from './serialAssign.service';
// MIGRATION: UI-Router removed, using Angular Router
// MIGRATION: UI-Router removed, using Angular Router
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { TipSharedService } from '../../sharedTools/tipSharedService.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import MessageDialogBoxService from '../messageDialogBox/messageDialogBox.service';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { hideModal, openTabFunction, showModal } from '../../utils/htmlComponentUtils';
import { map } from 'rxjs/operators';
import { firstValueFrom } from '../../utils/observableUtils';
import { GridComponent, gridDoubleClick, gridGetSelectedRowsDataAll } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import * as lodash from 'lodash';
import { GCustomerParts } from 'src/sm_client/app/common/dataservice/domain/gCustomerParts.model';
import { ItemMasterControlFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { WorkOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { isNullOrEmpty, isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { CustomerRequestDTO } from 'src/sm_client/app/common/dataservice/dto/customerRequestDTO.model';
import { AssignedSerialNumberForWorkOrderDTO } from 'src/sm_client/app/common/dataservice/dto/assignedSerialNumberForWorkOrderDTO.model';
import { SnBomUpper } from 'src/sm_client/app/common/dataservice/domain/snBomUpper.model';
import { TipZoomMemoFormComponent } from 'src/sm_client/app/components/common/tipZoomMemoForm/tipZoomMemoForm.component';
import { getSerialsFromFile } from "src/sm_client/app/utils/fileReadUtils";
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { TraceableElementDTO } from 'src/sm_client/app/common/dataservice/dto/traceableElementDTO.model';
import { NavigationService } from '../../services/navigation.service';

@Component({
    selector: 'serial-assign',
    templateUrl: './serialAssign.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        RouterModule,
        TipZoomMemoFormComponent,
        PartNumberFindFormComponent,
        ItemMasterControlFindFormComponent,
        OperationFindFormComponent,
        WorkOrderFindFormComponent,
        CustomerFindFormComponent
    ],})
export class SerialAssignComponent extends BaseComponentController implements OnInit, OnDestroy {
    serialAssignService: SerialAssignService;
    messageDialogBoxService: MessageDialogBoxService;
    tipSharedService: TipSharedService;
    findFormLoaded: any;
    seeAutoCustAssign: boolean;
    angularDataService: AngularDataService;
    accessType: any;
    customerData: any;
    viewOnly: boolean;
    choice: string;
    reassignCount: number;
    userCanEdit: boolean;
    canEditThisPage: boolean;
    canCreateConfig: boolean;
    canAutoAssign: boolean;
    canUnAssign: boolean;
    canManualAssign: boolean;
    canAutoCustAssign: boolean;
    reassignModified: boolean;
    buildUid: boolean;
    serialQtyExceeded: boolean;
    custSerialAssignFailed: boolean;
    userAcceptedWarningMsgs: boolean;
    partHoldChecks: number[];
    partIsOnHold: boolean;
    proceedNoUid: boolean;
    proceedRevDiff: boolean;
    autoAssignmentInProgress: boolean;
    softValidateReassignRow: boolean;
    softValidateReassignRowConfirm: boolean;
    softValidateReassignRowFunc: any;
    attemptedToAssign: boolean;
    rejectedItemMasterControl: boolean;
    headerData: any;
    tccData: any;
    workOrderData: any;
    domain: SerialAssignDomain;
    sfeSnAssignGridContainer: string;
    sfeSnAssignGenericName: string;
    assignGridConfig: TipGridConfig<any>;
    assignGridData: AssignedSerialNumberForWorkOrderDTO[];
    assignGridCanEdit: boolean;
    sfeSnRangeGridContainer: string;
    sfeSnRangeGenericName: string;
    snRangeGridConfig: TipGridConfig<any>;
    snRangeGridData: any[];
    snRangeGridCanEdit: boolean;
    sfeSnReassignGridContainer: string;
    sfeSnReassignGenericName: string;
    reassignGridConfig: TipGridConfig<any>;
    reassignGridData: any[];
    reassignGridCanEdit: boolean;
    sfeSnIntCustGridContainer: string;
    sfeSnIntCustGenericName: string;
    snIntCustGridConfig: TipGridConfig<any>;
    snIntCustGridData: any[];
    selectBOMPartRevContainer: string;
    selectBOMPartRev: any;
    bomPartRevGridConfig: TipGridConfig<any>;
    itemMaster: any;
    snSetup: any;
    snGtrThanWoQty: any;
    snPwadmin: any;
    criticalView: any;
    standardView: any;
    tccTopView: any;
    tccMiddleView: any;
    tccBottomView: any;
    lookUpUIElementById: any;
    BOMPartRevRowSelectedData: any;
    multipleTCBom: any;
    configurationPartRev: any;
    validatingPhantomPart: any;
    serialAddCancel: any;
    reassignQtyExceeded: any;
    processManualCheck: any;
    assignRevDiffFlag: any;
    autoAssignSerialFlag: any;
    autoAssignRevDiffFlag: any;
    reassignRevDiffFlag: any;
    assignCancelFlag: any;
    origWoPartNumber: any;
    focusId: any;
    workOrderType: any;
    canEditThispage: any;
    woFrom: string;
    currentWoNumber: any;
    customerPart: GCustomerParts;
    partFrom: string;
    isPhantomPart: boolean;
    phantomPart: any;
    @ViewChild('sfeSnAssignGridComponent') sfeSnAssignGridComponent: GridComponent;
    @ViewChild('sfeSnRangeGridComponent') sfeSnRangeGridComponent: GridComponent;
    @ViewChild(ItemMasterControlFindFormComponent) itemMasterControlFindFormComponent: ItemMasterControlFindFormComponent;
    @ViewChild(OperationFindFormComponent) operationFindFormComponent: OperationFindFormComponent;
    @ViewChild(WorkOrderFindFormComponent) workOrderFindFormComponent: WorkOrderFindFormComponent;
    @ViewChild(PartNumberFindFormComponent) partNumberFindFormComponent: PartNumberFindFormComponent;
    @ViewChild(CustomerFindFormComponent) customerFindFormComponent: CustomerFindFormComponent;
    @ViewChild('bomPartRevGridComponent') bomPartRevGridComponent: GridComponent;
    @ViewChild(TipZoomMemoFormComponent) tipZoomMemoFormComponent: TipZoomMemoFormComponent;
    currentSerialPattern: any; 
    assignableSerialLotQty: number;
    rangePattern: string;
    rangeStart: string;
    rangeEnd: string;
    totalSerialAssign: number;
    rangeLotQty: any;
    rangeFrom: any;
    invalidSerialRange: boolean;
    invalidSerialRangeMessage: string;
    serialNumbersToAdd: string[];
    createConfigRowsData: any;
    enableDefaultOperationCodeForNewTC: any;
    promptWhenSNAssignTCCreateIsInited: any;
    defaultOperationCode: any;
    partRevWarningMessage: any;
    snBOMUpperList: SnBomUpper[];
    onlyCreateSNUpper: boolean;
    bomPartRevExits: any;
    skipOperationCodeValidation: any;
    skipBomUpperLevelValidation: any;
    validationWarningMessage: any;
    operationCodeField: boolean;
    NO_TRACEABLE_BOM_FOR_PN: boolean;
    zoomElement: any;
    lookupParams: any;
    disOkRemoveSerialBtn: boolean;
   
    constructor(serialAssignService : SerialAssignService, angularDataService: AngularDataService, serialAssignDomain: SerialAssignDomain, navigationService: NavigationService, tipSharedService: TipSharedService, private router: Router, private activatedRoute: ActivatedRoute){
        super("serialAssign", angularDataService, navigationService, serialAssignDomain,  tipSharedService);
   
       // this.fromState = $stateParams.fromState;
        this.domain = serialAssignDomain;
        this.serialAssignService = serialAssignService;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.findFormLoaded = {};
        this.seeAutoCustAssign = false;
        this.vari = this.angularDataService.returnLanguage();
        this.userData = this.angularDataService.getUser().getUserData();
        this.navigationService = navigationService;

        let sfeMenuAccess = this.userData && this.userData.menuAccessMap.SFEfrmGSerialAssignments822 ?
            this.userData.menuAccessMap.SFEfrmGSerialAssignments822.accessType : "N";
        let tipQaMenuAccess = this.userData && this.userData.menuAccessMap.SNfrmGSerialAssignments5 ?
            this.userData && this.userData.menuAccessMap.SNfrmGSerialAssignments5.accessType : "N";
        this.accessType = this.userData.moduleId === 'SFE' ? sfeMenuAccess : tipQaMenuAccess;
        this.itemMaster = {};
        this.customerData = {};
        this.getSnSetup().then(() => {
            this.getPwadmin().then(() => {
                this.choice = "B";
                this.reassignCount = 0;
                if (this.accessType == "N") {
                    this.warningMessage = "You are not authorized to access serial assignment";
                    // MIGRATION: UI-Router stateService replaced with Angular Router
                    this.router.navigate(['/error'], { queryParams: { data: this.warningMessage } });
                } else if (this.accessType == "E") {
                    this.viewOnly = false;
                } else if (this.accessType == "V") {
                    this.viewOnly = true;
                }
                this.userCanEdit = !this.viewOnly;

                //this.snGtrThanWoQty = this.snSetup.snGtrThanWoQty;
                this.canEditThisPage = !this.viewOnly;
                this.canCreateConfig = false;
                this.canAutoAssign = false;
                this.canUnAssign = false;
                this.canManualAssign = false;
                this.canAutoCustAssign = false;
                this.reassignModified = false;
                this.buildUid = false;
                this.serialQtyExceeded = false;
                this.custSerialAssignFailed = false;
                this.userAcceptedWarningMsgs = false;
                this.partHoldChecks = [ this.enums.ITEM_MASTER_HOLD.ASSIGNSERIALS ];
                this.partIsOnHold = false;
                this.proceedNoUid = false;
                this.proceedRevDiff = false;
                this.customerData = {};
                this.autoAssignmentInProgress = false;
                this.softValidateReassignRow = false;
                this.softValidateReassignRowConfirm = false;
                this.softValidateReassignRowFunc = null;
                this.attemptedToAssign = false;
                this.rejectedItemMasterControl = false;

                this.headerData = {};
                this.headerData.operator = this.userData.loginId;
                this.headerData.phantomQty = 1;
                this.headerData.totAssign = 0;
                this.headerData.totPhantomAssign = 0;

                this.tccData = {};

                this.initGrids();

                this.workOrderData = {};
               
                //this.workOrderData.workOrder = this.domain.selectedWorkOrderData.workOrder;
                //this.woChanged();

                this.activate();
            });
        });

        let self = this;

        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', () => {
            this.vari = this.angularDataService.returnLanguage();
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    initGrids () {
        this.sfeSnAssignGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SNASSIGN_GRID_CONTAINER;
        this.sfeSnAssignGenericName = GRID_CONTAINERS_GENERIC_NAMES.SNASSIGN_GENERIC_NAME;
        this.assignGridConfig = this.getAssignGrid( this );
        this.assignGridData = [];
        this.assignGridCanEdit = false;

        this.sfeSnRangeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_SNRANGE_GRID_CONTAINER;
        this.sfeSnRangeGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_SNRANGE_GENERIC_NAME;
        this.snRangeGridConfig = this.getRangeGrid( this.vari[0] );
        this.snRangeGridData = [];
        this.snRangeGridCanEdit = false;

        this.sfeSnReassignGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_SNREASSIGN_GRID_CONTAINER;
        this.sfeSnReassignGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_SNREASSIGN_GENERIC_NAME;
        this.reassignGridConfig = this.getReassignGrid( this.vari[0] );
        this.reassignGridData = [];
        this.reassignGridCanEdit = true;

        this.sfeSnIntCustGridContainer = GRID_CONTAINERS_GENERIC_NAMES.SFE_INTCUSTDATA_GRID_CONTAINER;
        this.sfeSnIntCustGenericName = GRID_CONTAINERS_GENERIC_NAMES.SFE_INTCUSTDATA_GENERIC_NAME;
        this.snIntCustGridConfig = this.getIntCustGrid( this.vari[0] );
        this.snIntCustGridData = [];

        this.selectBOMPartRevContainer = GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION_CONTAINER;
       // this.selectBOMPartRev = GRID_CONTAINERS_GENERIC_NAMES.SELECT_BOM_PART_REVISION;
        this.bomPartRevGridConfig = this.getBomPartRevisionGrid( this.vari[0] );
    }

    activate () {
        super.activate();
        this.getTccTop();
        this.getTccMiddle();
        this.getTccBottom();
        this.getCriticalView();
        this.uidChange();
        if ( this.viewOnly ) {
            this.setScreenViewOnly ();
        }
       let  element: HTMLElement = document.getElementById('snAssign') as HTMLElement;
       element.click();
      //  $('#snAssign').trigger('click');
       // setTimeout( "", 10 );
       // setTimeout( "openTabFunction('click', 'serialAssign')", 10 );
    }

    getBuildUid () {
        this.buildUid = true;
        if ( this.userData.businessUnitObj.generateUidSnAssign != "T" ) {
            this.buildUid = false;
        } else
        if ( this.userData.businessUnitObj.genUidOnlyUidTraceParts == "T" &&
                ( !this.itemMaster || this.itemMaster.traceByUid != "T" ) ) {
            this.buildUid = false;
        }
    }

    getSnSetup () {
        return firstValueFrom(this.angularDataService.getSnSetup().pipe(map(response => response.body)))
            .then( data => {
                // TODO: Fix hlog usage - $log.info( 'get snSetup: ', data );
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage( data.message );
                    showModal("#warningMess");
                } else {
                    this.snSetup = data.snSetup;
                    this.snGtrThanWoQty = this.snSetup.snGtrThanWoQty;
                }
            } );
    }

    //get SN PwAdmin Data
    getPwadmin () {
        let self = this;
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        return firstValueFrom(this.angularDataService.getSnPwAdmin( params ).pipe(map(response => response.body)))
            .then( data => {
                // TODO: Fix hlog usage - $log.info( 'getSnPwAdmin: ', data );
                if ( data.message ) {
                    self.warningMessage = data.message;
                    showModal("#snAssignWarnModel");
                   // angular.element( "#snAssignWarnModel" ).modal( "show" );
                } else {
                    self.snPwadmin = data.snPwadmin;
                    if (self.snPwadmin.allowAutoCustSnAssign == 'T') {
                        this.seeAutoCustAssign = true;
                    } else {
                        this.seeAutoCustAssign = false;
                    }
                }
            } );
    }

    uidChange () {
        if ( this.choice === 'B' ) {
            this.getStandardBU();
        } else {
            this.getStandardCU();
        }
        let combinedArrayOfAllSection:any[] = [ this.criticalView, this.standardView, this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        this.lookUpUIElementById = super.createAndLoadLookUpMap( combinedArrayOfAllSection );
        this.assignViewDataSources( this.criticalView, this.standardView, this.tccTopView, this.tccMiddleView, this.tccBottomView );
    }

    autoCustGen() {
        let self = this;
        let ginst = this.sfeSnAssignGridComponent.getGridInstance();
        let rows = ginst.getSelectedRowsData();
        // validate
        for (let i = 0; i < rows.length; i++) {
            if (rows[i].custSerialNumber) {
                let message = "CUSTOMER_SERIAL_NUMBER_ALREADY_ASSIGNED";
                this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK);
                return;
            }
        }
        // run
        let params = {
            "workOrder":         this.workOrderData.workOrder,
            "customerNumber":    this.workOrderData.customerId,
            "partNumber":        this.workOrderData.partNumber,
            "businessUnit":      this.userData.businessUnit,
            "serialAssignments": rows
        };
        this.serialAssignService.autoAssignCustSerialNumbers(params).subscribe(data => {
            // TODO: Fix hlog usage - $log.info("autoAssignCustSerialNumbers result: ", data);
            if (data.message) {
                self.messageDialogBoxService.show(data.message, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
            }
        });
    }

    setScreenViewOnly () {
        this.canEditThisPage = false;
        this.userCanEdit = false;
        let combinedArrayOfAllSection = [ this.standardView, this.tccTopView, this.tccMiddleView, this.tccBottomView ];
        super.setScreenViewOnly( combinedArrayOfAllSection );
    }

    assignViewDataSources ( criticalView, standardView, tccTopView, tccMiddleView, tccBottomView ) {
        this.assignUILayoutDataSources( criticalView );
        this.assignUILayoutDataSources( standardView );
        this.assignUILayoutDataSources( tccTopView );
        this.assignUILayoutDataSources( tccMiddleView );
        this.assignUILayoutDataSources( tccBottomView );
    }

    getAssignGrid ( self ) {
        let lang = self.vari[0];
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeSnAssignGridContainer); //Load default config from Grid Component
        gridConfig.columns = self.serialAssignService.getAssignListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": false,
        };
        gridConfig.selection = {
            "mode": "multiple"
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        
        gridConfig.onSelectionChanged = ( selectedRows ) => {
            self.canCreateConfig = self.canCreateConfiguration( selectedRows.selectedRowsData );
            self.canUnAssign = ( self.canEditThisPage && !self.rejectedItemMasterControl && self.snPwadmin.allowSnUnassign == "T" && selectedRows.selectedRowsData.length > 0 );
            self.canAutoCustAssign = ( self.canEditThisPage && !self.rejectedItemMasterControl && self.snPwadmin.allowAutoCustSnAssign == "T" && self.customerPart && self.customerPart.autoGenSerialNumber == 'S' && self.customerPart.autoAssignSerial != 'T' && selectedRows.selectedRowsData.length > 0 );
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                this.openTcTraceability(e.data);
            }
        };
        return gridConfig;
    }

    openTcTraceability(selectedRow) {
        if (selectedRow.configCreated == 'T' && this.userData && this.userData.menuAccessMap && this.userData.menuAccessMap.SNfrmSnConfiguration5 && this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType != 'N') {
            let params = {
                "serialNum":  selectedRow.serialNum,
                "partNumber": selectedRow.partNumber,
                "snSetup":    this.snSetup,
                "snPwadmin":  this.snPwadmin,
                "accessType": this.userData.menuAccessMap.SNfrmSnConfiguration5.accessType
            };

            // MIGRATION: UI-Router stateService replaced with Angular Router
            this.router.navigate(['/app/traceableconfiguration/tcdetail'], { queryParams: params });
        }
    }

    getRangeGrid ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeSnRangeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.serialAssignService.getSerialColumn( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = false;
        gridConfig.columnChooser = {
            "enabled": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.filterRow = {
            "visible": false
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.selection = {
            "mode":               'multiple',
            "showCheckBoxesMode": 'none'
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'standard'
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );

            this.disOkRemoveSerialBtn = e.component.getSelectedRowKeys().length == 0;
        };

        //gridConfig.height = 200;
        return gridConfig;
    }

    getReassignGrid ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeSnReassignGridContainer);
        gridConfig.columns = this.serialAssignService.getReassignListColumns( lang );
        gridConfig.height = 400;
        gridConfig.editing = {
            "mode": 'row',
            "allowUpdating": this.reassignGridCanEdit,
            "allowDeleting": this.reassignGridCanEdit,
            "allowAdding": this.reassignGridCanEdit
        };

        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
        };
        gridConfig.onEditingStart = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditingStart', e );
        };
        gridConfig.onRowRemoved = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowRemoving', e );
        };
        gridConfig.onRowPrepared = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowPrepared', e );
        };
        gridConfig.onInitNewRow = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onInitNewRow', e );
        };

        gridConfig.onRowRemoved = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowRemoving', e );
            this.setReassignModified();
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );
            if ( e.parentType == 'dataRow' && e.dataField == 'serialNumber' ) {
                e.editorElement.classList.add( "uppercase" );
                e.editorOptions.maxLength = 40;
            }
            if ( e.parentType == 'dataRow' && e.dataField == 'partNumber' ) {
                e.editorOptions.maxLength = 50;
                e.editorElement.classList.add( "uppercase" );
            }
        };
        gridConfig.onRowUpdating = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowUpdating', e );
            let d = $.Deferred();
            this.validateReassignRow( e, d, e );
            e.cancel = d.promise();
        };
        gridConfig.onRowUpdated = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowUpdated', e );
            this.setReassignModified();
        };
        gridConfig.onRowInserting = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowInserting', e );
            let d = $.Deferred();
            this.validateReassignRow( e.data, d, e );
            e.cancel = d.promise();
        };
        gridConfig.onRowInserted = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowInserted', e );
            this.setReassignModified();
        };

        return gridConfig;
    }

    getIntCustGrid ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.sfeSnIntCustGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.serialAssignService.getIntCustListColumns( lang, this.snSetup.custSnValidate );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true,
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results',
        // };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );

            if ( e.dataField == "custSerialNumber" ) {
                e.editorOptions.onValueChanged = function ( args ) {
                    // TODO: Fix hlog usage - $log.info( 'onValueChanged', args );
                    e.row.data.custSerialNumber = args.value;
                    // self.setHasChanged();
                    // self.recordEdited = true;
                };
            }
        };
        return gridConfig;
    }

    getBomPartRevisionGrid ( lang ) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.selectBOMPartRevContainer); //Load default config from Grid Component
        gridConfig.columns = this.serialAssignService.getBomPartRevListColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging.enabled = false;
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 300;
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results',
        // };
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
                this.BOMPartRevRowSelectedData = e.component.getSelectedRowsData( )[0];
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.BOMPartRevRowSelectedData = e.data;
                if ( this.multipleTCBom ) {
                    this.configurationPartRev = this.BOMPartRevRowSelectedData.ulPartRev;
                }
            }
        };
        return gridConfig;
    }

    getCriticalView () {
        this.criticalView = [
            {
                "id":             "operator",
                "elementType":    "input",
                "displayLabelID": "OPERATOR",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "headerData",
                "bindValue":      "operator",
                "helpdoc_key":    "OPERATOR"
            },
            {
                "id":               "workOrder",
                "elementType":      "searchableinput",
                "displayLabelID":   "WORK_ORDER",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "workOrderData",
                "bindValue":        "workOrder",
                "ngClickEventName": "openWorkOrderFind",
                "ngBlurEventName":  "woChanged",
                "helpdoc_key":      "WORK_ORDER"
            },
            {
                "id":             "orderQty",
                "elementType":    "input",
                "displayLabelID": "WO_QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "workOrderData",
                "bindValue":      "orderQty",
                "helpdoc_key":    "Work_Order_QTY"
            },
            {
                "id":             "totAssign",
                "elementType":    "input",
                "displayLabelID": "TOTAL_SERIAL_ASSIGN",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "headerData",
                "bindValue":      "totAssign",
                "helpdoc_key":    "TOTAL_SNS_ASSIGNED"
            },
            {
                "id":               "partNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "workOrderData",
                "bindValue":        "partNumber",
                "ngClickEventName": "openPartFind",
                "ngBlurEventName":  "partNumberChanged",
                "helpdoc_key":      "PART_NUMBER"
            },
            {
                "id":              "partRevision",
                "elementType":     "input",
                "displayLabelID":  "PART_REVISION",
                "isVisible":       true,
                "isReadOnly":      true,
                "isRequired":      false,
                "drawRedBorder":   false,
                "dataSourceName":  "workOrderData",
                "bindValue":       "partRevision",
                "maxlength":       20,
                "ngBlurEventName": "partRevChanged",
                "helpdoc_key":     "PART_REVISION"
            },
            {
                "id":             "phantomQty",
                "elementType":    "input",
                "displayLabelID": "PHANTOM_QTY_PER_ASSEMBLY",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "headerData",
                "bindValue":      "phantomQty",
            },
            {
                "id":             "totPhantomAssign",
                "elementType":    "input",
                "displayLabelID": "TOTAL_PHANTOM_SN_ASSIGN",
                "isVisible":      false,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "headerData",
                "bindValue":      "totPhantomAssign"
            }
        ];
    }

    getStandardBU () {
        this.standardView = [
            {
                "id":             "businessUnit",
                "elementType":    "input",
                "displayLabelID": "BUSINESS_UNIT",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "userData.businessUnitObj",
                "bindValue":      "businessUnit"
            },
            {
                "id":             "enterpriseIdentifier",
                "elementType":    "input",
                "displayLabelID": "ENTERPRISE_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "userData.businessUnitObj",
                "bindValue":      "enterpriseIdentifier"
            },
            {
                "id":             "issuingAgencyCode",
                "elementType":    "input",
                "displayLabelID": "ISSUING_AGENCY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "userData.businessUnitObj",
                "bindValue":      "issuingAgencyCode",
                "helpdoc_key":    "ISSUING_AGENCY_CODE"
            }

        ];
    }

    getStandardCU () {
        this.standardView = [
            {
                "id":                "customerNumber",
                "elementType":       "searchableinput",
                "displayLabelID":    "CUSTOMER",
                "isVisible":         true,
                "isReadOnly":        this.userData.restrictCustomer,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "customerData",
                "bindValue":         "customerNumber",
                "ngClickEventName":  "openCustomerFind",
                "ngChangeEventName": "custChanged"
            },
            {
                "id":             "enterpriseIdentifier",
                "elementType":    "input",
                "displayLabelID": "ENTERPRISE_IDENTIFIER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "customerData",
                "bindValue":      "enterpriseIdentifier"
            },
            {
                "id":             "issuingAgencyCode",
                "elementType":    "input",
                "displayLabelID": "ISSUING_AGENCY_CODE",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "customerData",
                "bindValue":      "issuingAgencyCode"
            }

        ];
    }

    getTccTop () {
        this.tccTopView = [
            {
                "id":               "tccOperationCode",
                "elementType":      "searchableinput",
                "displayLabelID":   "OPERATION_CODE",
                "isVisible":        true,
                "isReadOnly":       false,
                "isRequired":       false,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "operationCode",
                "ngClickEventName": "openOperationFind"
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
                "bindValue":        "workOrder",
                "ngClickEventName": "openTccWorkOrderFind",
            },
            {
                "id":               "tccPartNumber",
                "elementType":      "searchableinput",
                "displayLabelID":   "PART_NUMBER",
                "isVisible":        true,
                "isReadOnly":       true,
                "isRequired":       true,
                "drawRedBorder":    false,
                "dataSourceName":   "tccData",
                "bindValue":        "partNumber",
                "ngClickEventName": "openTccPartFind"
            },
            {
                "id":             "tccPartRevision",
                "elementType":    "input",
                "displayLabelID": "PART_REVISION",
                "isVisible":      true,
                "isReadOnly":     this.snSetup.revFromBomRecv == "N" ? false : true,
                "isRequired":     true,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "maxlength":      20,
                "bindValue":      "partRevision"
            },
            {
                "id":             "tccSerialNumber",
                "elementType":    "input",
                "displayLabelID": "SERIAL_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "serialNumber"
            }
        ];
    }

    getTccMiddle () {
        this.tccMiddleView = [
            {
                "id":             "tccQuantity",
                "elementType":    "number",
                "displayLabelID": "QUANTITY",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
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
                "dataSourceName": "tccData",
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
                "dataSourceName": "tccData",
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
                "dataSourceName": "tccData",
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
                "dataSourceName": "tccData",
                "bindValue":      "traceCode"
            },
            {
                "id":             "tccReceiverNum",
                "elementType":    "input",
                "displayLabelID": "RECEIVER_NUMBER",
                "isVisible":      true,
                "isReadOnly":     true,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
                "bindValue":      "receiverNum"
            }
        ];
    }

    getTccBottom () {
        this.tccBottomView = [
            {
                "id":             "useTraceBom",
                "elementType":    "uicheckbox",
                "displayLabelID": "USE_TRACE_BOM",
                "isVisible":      true,
                "isReadOnly":     false,
                "isRequired":     false,
                "drawRedBorder":  false,
                "dataSourceName": "tccData",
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
                "dataSourceName": "tccData",
                "bindValue":      "usePickList"
            },
            {
                "id":                "ulComments",
                "elementType":       "textarea",
                "displayLabelID":    "UPPER_LEVEL_COMMENTS",
                "isVisible":         true,
                "isReadOnly":        false,
                "isRequired":        false,
                "drawRedBorder":     false,
                "dataSourceName":    "tccData",
                "bindValue":         "ulComments",
                "ngChangeEventName": "updateComment",
                "zoomMemoEventName": "openZoomMemoForm",
            }
        ];
    }

    updateComment () {
        // Intentionally left blank, cannot be deleted
    }

    clickWarningOk () {
       // angular.element( '#snAssignWarnModel' ).modal( 'hide' );
        hideModal("#snAssignWarnModel");
        if ( this.custSerialAssignFailed ) {
            showModal("#sfeIternalCustomerModal");
            //angular.element( '#sfeIternalCustomerModal' ).modal( 'show' );
        } else {
            this.doFocus();
        }
    }

    clickWarningYes () {
       //angular.element( '#sfeSnAssignYesNoModel' ).modal( 'hide' );
        hideModal("#sfeSnAssignYesNoModel");
        if ( this.softValidateReassignRow ) {
            this.softValidateReassignRow = false;
            this.softValidateReassignRowConfirm = true;
            this.softValidateReassignRowFunc();
        } else if ( this.attemptedToAssign ) {
            this.attemptedToAssign = false;
            this.findFormLoaded.itemMasterControlForm = true;
            setTimeout(() => {
                this.itemMasterControlFindFormComponent.getItemMasterHold(this.workOrderData.partNumber, [], false)
            }, 0);
        } else if ( this.validatingPhantomPart ) {
            this.assignPhantomPart();
        } else if ( this.serialAddCancel ) {
            this.assignGridData = [];
            // this.assignDataIsModified = false;
            this.serialAddCancel = false;
        } else if ( this.serialQtyExceeded ) {
            this.serialQtyExceeded = false;
            this.addSerialRangeToGrid();
        } else if ( this.custSerialAssignFailed ) {
            this.userAcceptedWarningMsgs = true;
            this.custSerialAssignFailed = false;
            this.processAssign();
        } else if ( this.reassignQtyExceeded ) {
            this.reassignQtyExceeded = false;
            this.applyReassignUpdate();
        } else if ( this.processManualCheck ) {
            this.processManualCheck = false;
            this.proceedNoUid = true;
            this.processAssign();
        } else if ( this.assignRevDiffFlag ) {
            this.assignRevDiffFlag = false;
            this.proceedRevDiff = true;
            this.processAssign();
        } else if ( this.autoAssignSerialFlag ) {
            this.autoAssignSerialFlag = false;
            this.proceedNoUid = true;
            this.autoAssignSerials();
        } else if ( this.autoAssignRevDiffFlag ) {
            this.autoAssignRevDiffFlag = false;
            this.proceedRevDiff = true;
            this.autoAssignSerials();
        } else if ( this.reassignRevDiffFlag ) {
            this.reassignRevDiffFlag = false;
            this.proceedRevDiff = true;
            this.reassignApplyClick();
        } else if ( this.assignCancelFlag ) {
            this.assignCancelFlag = false;
            hideModal("#sfeSnAssignRangeModal");
            //angular.element( '#sfeSnAssignRangeModal' ).modal( 'hide' );
        }
    }

    clickWarningNo () {
       // angular.element( '#sfeSnAssignYesNoModel' ).modal( 'hide' );
        hideModal('#sfeSnAssignYesNoModel');
        if ( this.validatingPhantomPart ) {
            this.workOrderData.partNumber = this.origWoPartNumber;
        }

        if (this.attemptedToAssign) {
            this.rejectedItemMasterControl = true;
            this.enableDisableFields();
        }

        this.softValidateReassignRow = false;
        this.softValidateReassignRowConfirm = false;
        this.softValidateReassignRowFunc = null;
        this.attemptedToAssign = false;
        this.validatingPhantomPart = false;
        this.serialQtyExceeded = false;
        this.serialAddCancel = false;
        this.reassignQtyExceeded = false;
        this.processManualCheck = false;
        this.autoAssignSerialFlag = false;
        this.autoAssignRevDiffFlag = false;
        this.assignRevDiffFlag = false;
        this.reassignRevDiffFlag = false;
        this.assignCancelFlag = false;
        this.doFocus();
    }

    doFocus () {
        if ( this.focusId ) {
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    enableDisableFields () {
        let canEditPart = ( this.canEditThisPage && this.snSetup.allowPhantomSnAssign == 'T' && ( this.headerData.totAssign >= this.workOrderData.orderQty ) );
        this.lookUpUIElementById.partNumber.isReadOnly = !canEditPart;
        this.lookUpUIElementById.partNumber.drawRedBorder = ( canEditPart );

        this.lookUpUIElementById.phantomQty.isVisible = ( this.snSetup.allowPhantomSnAssign == 'T' );
        this.lookUpUIElementById.phantomQty.isReadOnly = ( this.viewOnly || !this.lookUpUIElementById.phantomQty.isVisible || this.itemMaster.itemType != 'P' );
        this.lookUpUIElementById.partRevision.isReadOnly = this.snSetup.revFromBomRecv == "N" ? false : true;
        this.lookUpUIElementById.totPhantomAssign.isVisible = ( this.snSetup.allowPhantomSnAssign == 'T' );

        this.canUnAssign = false;   //Disable button now. Enable on row selection change instead
        this.canAutoCustAssign = false; //Disable button now. Enable on row selection change instead
        this.canAutoAssign = ( this.canEditThisPage && this.itemMaster.autoGenSerialNumber == "S" && this.workOrderType && this.workOrderType.autoAssignSerialNumbers == "T" && !this.rejectedItemMasterControl && this.getSerialQtyToAssign() > 0);
        this.canManualAssign = ( this.canEditThisPage && ( this.itemMaster.autoGenSerialNumber == "O" || this.snPwadmin.allowManualSnAssign == "T" ) && !this.rejectedItemMasterControl && this.getSerialQtyToAssign() > 0);
        this.assignGridCanEdit = false;
        this.reassignGridCanEdit = this.canEditThisPage && !this.rejectedItemMasterControl;
        this.viewOnly = !this.canEditThispage && this.rejectedItemMasterControl;
        this.updateGridConfigAfterEditAcessChange();
    }

    updateGridConfigAfterEditAcessChange () {
        this.reassignGridConfig = this.getReassignGrid( this.vari[0] );
    }

    openWorkOrderFind () {
        this.findFormLoaded.workOrderFindForm = true;
        setTimeout(() => {
           // angular.element( '#WorkOrderFind' ).modal( 'show' );
            showModal('#WorkOrderFind');
            this.woFrom = 'main';
            this.workOrderFindFormComponent.showFindForm(false, false, 'parent');
        }, 0);
    }

    openTccWorkOrderFind() {
        this.findFormLoaded.workOrderFindForm = true;
        setTimeout(() => {
           // angular.element( '#WorkOrderFind' ).modal( 'show' );
            showModal('#WorkOrderFind');
            this.woFrom = 'tcc';
            this.workOrderFindFormComponent.showFindForm(false, false, 'parent');
        }, 0);
    }

    selectWorkOrderFind(selectedRow) {
       // angular.element( '#WorkOrderFind' ).modal( 'hide' );
       // hideModal('#WorkOrderFind');
       console.log("Here in the selectWorkOrderFind ===>>", selectedRow);
       console.log("woFrom ===>>",this.woFrom);
        switch ( this.woFrom ) {
            case 'tcc':
                this.tccData.workOrder = selectedRow.workOrder;
                break;
            default:
                this.workOrderData.workOrder = selectedRow.workOrder;
                this.woChanged();
                break;
        }
    }

    woChanged () {
        // TODO: Fix hlog usage - $log.info( "woChanged" );
        if ( this.workOrderData && !isNullOrEmpty( this.workOrderData.workOrder ) && ( this.workOrderData.workOrder != this.currentWoNumber ) ) {
            var self = this;
            let params = {
                "workOrder":    this.workOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.serialAssignService.getWorkOrderData( params ).subscribe( data => {
                // TODO: Fix hlog usage - $log.info("getWorkOrderData data: ", data);
                if ( data.message ) {
                    self.warningMessage = this.getVariMessage( data.message );
                    self.setActiveWorkOrder( {} );
                    showModal('#snAssignWarnModel');
                   // angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    if ( self.objectIsEmpty ( data.workOrder ) ) {
                        self.setActiveWorkOrder( {} );
                        self.warningMessage = self.vari[0].ENTER_VALID_VARIABLE;
                        self.warningMessage = self.warningMessage.replace( "%1%", self.vari[0].WORK_ORDER );
                        self.focusId = 'workOrder';
                       // angular.element( '#snAssignWarnModel' ).modal( 'show' );
                        showModal('#snAssignWarnModel');
                    } else {
                        self.setActiveWorkOrder( data );
                    }
                }
            } );
        }
    }

    setActiveWorkOrder ( workOrderData ) {
        // TODO: Fix hlog usage - $log.info( "setActiveWorkOrder: ", workOrderData );
        let self = this;
        if ( this.objectIsEmpty( workOrderData ) ) {
            this.currentWoNumber = "";
            this.itemMaster = {};
            for ( let key in self.workOrderData.workOrder ) {
                self.workOrderData[key] = null;
            }
            this.workOrderType = {};
        } else {
            this.workOrderData = lodash.cloneDeep( workOrderData.workOrder );
            this.workOrderType = lodash.cloneDeep( workOrderData.workOrderType );
            this.currentWoNumber = this.workOrderData.workOrder;
            this.origWoPartNumber = this.workOrderData.partNumber;
            this.assignViewDataSources( this.criticalView, this.standardView, this.tccTopView, this.tccMiddleView, this.tccBottomView );
            this.loadItemMaster().then( () => {
                self.loadSerialAssign();
                self.loadCustomerPart();
                self.getBuildUid();
            });
        }
    }

    loadCustomerPart() {
        if (this.workOrderData && this.workOrderData.customerId && this.itemMaster && this.itemMaster.partNumber) {
            let params = {
                "customerNumber": this.workOrderData.customerId,
                "partNumber":     this.itemMaster.partNumber,
                "businessUnit":   this.userData.businessUnit
            };
            this.serialAssignService.getCustomerPartRel(params).subscribe( data => {
                // TODO: Fix hlog usage - $log.info("getCustomerPartRel result: ", data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage( data.message );
                    showModal('#snAssignWarnModel');
                } else {
                    this.customerPart = data.gCustomerParts;
                }
            });
        }
        else {
            this.customerPart = {};
        }
    }

    loadSerialAssign () {
        if ( this.workOrderData && !this.isNullOrEmpty( this.workOrderData.workOrder ) ) {
            var self = this;
            let params = {
                "workOrder":    this.workOrderData.workOrder,
                "businessUnit": this.userData.businessUnit
            };
            this.serialAssignService.getSerialAssign( params ).subscribe( data => {
                // TODO: Fix hlog usage - $log.info( "loadSerialAssign: ", data );
                if ( data.message ) {
                    self.warningMessage = this.getVariMessage( data.message );
                    showModal('#snAssignWarnModel');
                  //  angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
                    self.updateHeaderQtys();
                  //  openTabFunction('click', 'serialAssign');
                   // angular.element( '#snAssign' ).trigger( 'click' );
                    let  element: HTMLElement = document.getElementById('snAssign') as HTMLElement;
                    element.click();
                   //$('#snAssign').trigger('click');
                    self.enableDisableFields();
                }
            } );
        }
       
    }

    updateHeaderQtys () {
        this.headerData.totAssign = ( this.assignGridData.filter( function ( e ) {
            return e.itemType == 'Manufacturing' || e.itemType == 'Engineering';
        } ).length );

        this.headerData.totPhantomAssign = ( this.assignGridData.filter( function ( e ) {
            return e.itemType == 'Phantom';
        } ).length );
    }

    openPartFind () {
        this.findFormLoaded.partNumberFindForm = true;
        setTimeout(() => {
            this.partFrom = 'main';
            this.partNumberFindFormComponent.showFindForm(false);
        }, 0);
    }

    openTccPartFind () {
        this.partFrom = 'tcc';
    }

    partNumberFindFormGridClickOK ( selectedRow ) {
        //angular.element( '#partNumberQuery' ).modal( 'hide' );
        hideModal('#partNumberQuery');
        switch ( this.partFrom ) {
            case 'tcc':
                this.tccData.partNumber = selectedRow[0].partNumber;
                break;
            default:
                this.workOrderData.partNumber = selectedRow[0].partNumber;
                this.workOrderData.partRevision = selectedRow[0].partRevision;
                this.loadItemMaster();
                break;
        }
    }

    loadItemMaster () {
        let params = {
            "partNumber":   this.workOrderData.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        var self = this;
        return firstValueFrom(this.serialAssignService.getPartData( params )).then( data => {
            if ( data.message ) {
                self.warningMessage = this.getVariMessage( data.message );
                showModal('#snAssignWarnModel');
                //angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else if ( self.objectIsEmpty ( data.itemMaster ) ) {
                self.warningMessage = self.vari[0].ENTER_VALID_VARIABLE;
                self.warningMessage = self.warningMessage.replace( "%1%", self.vari[0].PART_NUMBER );
                self.focusId = 'partNumber';
                self.workOrderData.partNumber = self.origWoPartNumber;
                showModal('#snAssignWarnModel');
              //  angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else {
                self.setActivePartNumber( data.itemMaster );
            }
        } );
    }

    setActivePartNumber ( itemMaster ) {
        if ( itemMaster.partNumber == this.origWoPartNumber ) {
            this.itemMaster = itemMaster;
            this.isPhantomPart = ( itemMaster.itemType == 'P' );
            this.setCurrentSerialPattern();
            this.enableDisableFields();
            this.setPartHold();
        } else if ( itemMaster.itemType == 'P' ) {
            this.focusId = 'partNumber';
            this.validatingPhantomPart = true;
            this.phantomPart = itemMaster;
            this.warningMessage = this.vari[0].PHANTOM_SERIAL_ASSIGN;
            this.warningMessage = this.warningMessage.replace( "%1%", itemMaster.partNumber );
            showModal('#sfeSnAssignYesNoModel');
           // angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
        } else {
            this.workOrderData.partNumber = this.origWoPartNumber;
            this.headerData.phantomQty = 1;
            this.isPhantomPart = false;
            this.phantomPart = {};
            this.warningMessage = this.vari[0].PART_NOT_PHANTOM_OR_WO;
            this.focusId = 'partNumber';
            showModal('#snAssignWarnModel');
           // angular.element( '#snAssignWarnModel' ).modal( 'show' );
            this.enableDisableFields();
            this.setPartHold();
        }
    }

    setPartHold () {
        this.lookUpUIElementById.partNumber.isImportant = false;
        this.partIsOnHold = false;
        this.rejectedItemMasterControl = false;
        this.findFormLoaded.itemMasterControlForm = true;
        setTimeout(() => {
            this.itemMasterControlFindFormComponent.getItemMasterHold( this.itemMaster.partNumber, this.partHoldChecks, false).then( result =>{
                if ( result && result.length > 0 ) {
                    for ( let i = 0; i < result.length; i++ ) {
                        if ( result[i] == this.enums.ITEM_MASTER_HOLD.ASSIGNSERIALS ) {
                            this.partIsOnHold = true;
                        }
                    }
                }
                this.lookUpUIElementById.partNumber.isImportant = this.partIsOnHold;
                this.enableDisableFields();
                if (this.partIsOnHold) {
                    this.focusId = 'workOrder';
                    this.doFocus();
                }
            });
        }, 0);
    }

    assignPhantomPart () {
        if ( this.validatingPhantomPart ) {
            this.validatingPhantomPart = false;
            this.itemMaster = lodash.cloneDeep( this.phantomPart );
            this.isPhantomPart = true;
            this.phantomPart = {};
            this.setCurrentSerialPattern();
            this.enableDisableFields();
            this.setPartHold();

            // For phantom parts we need to check BOM to figure out the Phantom Qty Per Assy WR-III-35482-0004.08 - 0004.10
            let self = this;
            let params = {
                "workOrder":    this.workOrderData.workOrder,
                "businessUnit": this.userData.businessUnit,
                "llPartNumber": this.itemMaster.partNumber,
                "ulPartNumber": this.origWoPartNumber
            };
            this.serialAssignService.getTraceableBOMLower( params ).subscribe ( ( data ) => {
                // TODO: Fix hlog usage - $log.info("getTraceableBOMLower: ", data);
                if ( data.message ) {
                    self.warningMessage = self.getVariMessage(data.message);
                    showModal('#snAssignWarnModel');
                   // angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    if ( data.snBOMLowerList && data.snBOMLowerList.length > 0 ) {
                        self.headerData.phantomQty = data.snBOMLowerList[0].llQuantity;
                    }
                }
            } );
        }
    }

    setCurrentSerialPattern () {
        this.currentSerialPattern = ( this.isPhantomPart || isNullOrEmptyString(this.workOrderData.snPattern) ) ? this.itemMaster.patternNumber : this.workOrderData.snPattern;
    }

    partNumberChanged () {
        this.loadItemMaster();
    }

    partRevChanged () {
        if ( this.snSetup.checkPartRev == "T" && !this.isNullOrEmpty( this.workOrderData.partRevision ) ) {
            if ( this.workOrderData.partRevision != this.itemMaster.partRevision ) {
                this.warningMessage = this.vari[0].PART_REV_DOES_NOT_MATCH;
                this.focusId = 'partRevision';
                showModal('#sfeSnAssignYesNoModel');
            }
        }
    }

    openCustomerFind () {
        this.findFormLoaded.customerFindForm = true;
        setTimeout(() => {
            //showModal('#customerQuery');
            this.customerFindFormComponent.showFindForm();
           // openCustomerFindForm( this );
        }, 0);
    }

    customerFindFormGridClickOK ( selectedRows ) {
       // angular.element( '#customerQuery' ).modal( 'hide' );
      //  hideModal('#customerQuery');
        if ( selectedRows && selectedRows.length > 0 ) {
            this.customerData.customerNumber = selectedRows[0].customer;
            this.custChanged();
        }
    }

    custChanged () {
        let params: CustomerRequestDTO = {};
        params.customerNumber = this.customerData.customerNumber;
        params.businessUnit = this.userData.businessUnit;
        var self = this;
        this.serialAssignService.getCustomerData( params ).subscribe( data => {
            // TODO: Fix hlog usage - $log.info( "custChanged: ", data );
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                showModal('#snAssignWarnModel');
                //angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else {
                self.customerData = data.customer || {};
                // TODO: Fix hlog usage - $log.info( "customerData: ", self.customerData );
                self.uidChange();
            }
        } );
    }

    openOperationFind () {
        this.findFormLoaded.operationFindForm = true;
        setTimeout(() => {
            this.lookupParams = {};
            this.lookupParams.appliesTo = [ "APPLIES_TO_ROUTING" ];
            this.operationFindFormComponent.showFindForm();
        }, 0);
    }

    selectOperationFind ( selectedRow ) {
       // angular.element( '#OperationFind' ).modal( 'hide' );
        this.tccData.operationCode = selectedRow[0].operationCode;
    }

    unassignSerials () {
        // TODO: Fix hlog usage - $log.info( "unassignSerials" );

       // let rowData = gridGetSelectedRowsDataAll( this.sfeSnAssignGridContainer );
        let rowData = this.sfeSnAssignGridComponent.getGridInstance().getSelectedRowsData();
        let serialNumberList: any[] = [];
        let self = this;

        if ( rowData.length > 0 ) {
            let serialNum = '';
            for ( let i = 0; i < rowData.length; i++ ) {
                serialNum = rowData[i].serialNum;
                let serialNumObj = {
                    "workOrder":        this.workOrderData.workOrder,
                    "businessUnit":     this.userData.businessUnit,
                    "configCreated":    null,
                    "operator":         this.userData.loginId,
                    "serialNum":        serialNum,
                    "partNumber":       this.itemMaster.partNumber,
                    "partRevision":     this.itemMaster.partRevision,
                    "itemType":         this.itemMaster.itemType,
                    "labelPrinted":     "F",
                    "custSerialNumber": "",
                    "assetId":          "",
                    "locateCode":       "",
                    "contract":         "",
                    "contractLine":     "",
                    "customerNumber":   "",
                    "concatenatedUid":  "",
                    "storedUid":        ""
                };
                serialNumberList.push( serialNumObj );
            }
        }

        let params = {
            "workOrder":         this.workOrderData.workOrder,
            "businessUnit":      this.userData.businessUnit,
            "operator":          this.userData.loginId,
            "partNumber":        this.itemMaster.partNumber,
            "partRevision":      this.itemMaster.partRevision,
            "serialAssignments": serialNumberList,
            "lotQuantity":       serialNumberList.length
        };

        this.serialAssignService.unassignSerialNumbersFromWO( params ).subscribe ( ( data ) => {
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                } else {
                    self.warningMessage = data.message;
                }
                showModal('#snAssignWarnModel');
            } else {
                self.snRangeGridData = [];
                self.workOrderData.partNumber = self.origWoPartNumber;
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
                self.canUnAssign = false;
                self.updateHeaderQtys();
                self.enableDisableFields();
            }
        } );
    }

    isAssignGridDataMatchesWithServerSerialNumberList(serverSerialNumberList, assignGridData) {
        let isSerialListDirty = serverSerialNumberList.length != assignGridData.length;
        if (!isSerialListDirty) {
            serverSerialNumberList.forEach(nItem => {
                let found = assignGridData.find(oItem => {
                    return oItem.serialNum == nItem.serialNum;
                });
                if (!found) {
                    isSerialListDirty = true;
                }
            });
        }

        return !isSerialListDirty;
    }

    checkIfSerialListDirty(callBackIfNotDirty?, callBackIdentity?) {
        if (this.workOrderData && !isNullOrEmpty(this.workOrderData.workOrder)) {
            let self = this;
            let params = {
                "workOrder":    self.workOrderData.workOrder,
                "businessUnit": self.userData.businessUnit
            };
            self.serialAssignService.getSerialAssign(params).subscribe(data => {
                if (data.message) {
                    self.warningMessage = self.getVariMessage(data.message);
                    showModal('#snAssignWarnModel');
                 //   angular.element('#snAssignWarnModel').modal('show');
                } else if (data.assignedSerialNumberList) {
                    if (self.isAssignGridDataMatchesWithServerSerialNumberList(data.assignedSerialNumberList, self.assignGridData)) {
                        callBackIfNotDirty();
                    } else {
                        self.messageDialogBoxService.show("SERIAL_NUMBERS_ALREADY_EXIST_FOR_THIS_WORK_ORDER_THAT_ARE_NOT_LISTED", self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                            self.assignGridData = data.assignedSerialNumberList;
                            self.updateHeaderQtys();
                            if (callBackIdentity && callBackIdentity == 'RangeAdd') {
                                self.assignableSerialLotQty = self.getSerialQtyToAssign();
                            }
                           // openTabFunction('click', 'serialAssign');
                            //angular.element('#snAssign').trigger('click');
                            let  element: HTMLElement = document.getElementById('snAssign') as HTMLElement;
                            element.click();
                            //$('#snAssign').trigger('click');
                            self.enableDisableFields();
                        });
                    }
                }
            });
        }
    }

    autoAssignSerials () {
        // TODO: Fix hlog usage - $log.info( "autoAssignSerials" );
        if (this.partIsOnHold) {
            this.warningMessage = this.vari[0].CANNOT_INITIATE_A_SERIAL_NUMBER_ASSIGNMENT_WHERE_THE_PART_NUMBER_IS_ON_HOLD_DO_YOU_WISH_TO_VIEW_HELD_DETAILS;
            this.attemptedToAssign = true;
            showModal('#sfeSnAssignYesNoModel');
            return;
        }
        if (this.getSerialQtyToAssign() > 0) {
            this.checkIfSerialListDirty(() => this.autoAssignSerialsInit());
        }
    }

    autoAssignSerialsInit() {
        this.autoAssignmentInProgress = true;
        let customerNum = null;
        let agencyCode = null;
        let enterpriseId = null;
        if ( this.buildUid ) {
            if ( this.choice == 'C' ) {
                customerNum = this.customerData.customerNumber;
                agencyCode = this.customerData.issuingAgencyCode;
                enterpriseId = this.customerData.enterpriseIdentifier;
            } else {
                agencyCode = this.userData.businessUnitObj.issuingAgencyCode;
                enterpriseId = this.userData.businessUnitObj.enterpriseIdentifier;
            }
            if ( agencyCode != 'D' || !enterpriseId ) {
                if ( !this.proceedNoUid ) {
                    this.autoAssignSerialFlag = true;
                    this.warningMessage = this.vari[0].NOUID_GENERATION;
                    showModal('#sfeSnAssignYesNoModel');
                    //angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
                    return;
                }
            }
        }
        if ( !this.proceedRevDiff && this.snSetup.checkPartRev == "T" &&
                !this.isNullOrEmpty( this.workOrderData.partRevision ) &&
                this.workOrderData.partRevision != this.itemMaster.partRevision ) {
            this.warningMessage = this.vari[0].PART_REV_DOES_NOT_MATCH;
            this.focusId = 'workOrder';
            this.autoAssignRevDiffFlag = true;
            showModal('#sfeSnAssignYesNoModel');
            //angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            return;
        }
        this.autoGenerateSerialNumbers ( [], customerNum );
    }

    printSerialLabels () {
        // TODO: Fix hlog usage - $log.info( "printSerialLabels" );
    }

    getSerialQtyToAssign () {
        if ( this.isPhantomPart ) {
            return ( this.headerData.phantomQty * this.workOrderData.orderQty ) - this.headerData.totPhantomAssign;
        } else {
            return ( this.workOrderData.orderQty - this.headerData.totAssign );
        }
    }

    openManualAssign() {
        this.checkIfSerialListDirty(() => this.openManualAssignInit());
    }

    openManualAssignInit ( val? ) {
        this.autoAssignmentInProgress = false;
        this.snRangeGridData = [];
        this.rangePattern = "";
        this.rangeStart = "";
        this.rangeEnd = "";
        this.totalSerialAssign = 0;
        this.disOkRemoveSerialBtn = this.totalSerialAssign == 0;
        this.proceedNoUid = false;
        this.rangeLotQty = ( this.isPhantomPart ) ? ( this.headerData.phantomQty * this.workOrderData.orderQty ) : this.workOrderData.orderQty;
        this.assignableSerialLotQty = this.getSerialQtyToAssign();

        if (this.partIsOnHold) {
            this.warningMessage = this.vari[0].CANNOT_INITIATE_A_SERIAL_NUMBER_ASSIGNMENT_WHERE_THE_PART_NUMBER_IS_ON_HOLD_DO_YOU_WISH_TO_VIEW_HELD_DETAILS;
            this.attemptedToAssign = true;
            showModal('#sfeSnAssignYesNoModel');
            //angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            return;
        }

        if ( this.workOrderData ) {
            this.rangePattern = this.currentSerialPattern;
        }

        this.rangeFrom = val;
        showModal('#sfeSnAssignRangeModal');
       // angular.element( '#sfeSnAssignRangeModal' ).modal( 'show' );
    }

    manualAssignOkClick () {
       // angular.element( '#sfeSnAssignRangeModal' ).modal( 'hide' );
        hideModal('#sfeSnAssignRangeModal');
        this.checkIfSerialListDirty(() => this.manualAssignOkClickInit());
    }

    manualAssignOkClickInit () {
        if ( this.itemMaster.promptCustSnInfo == 'T' && ( this.workOrderData.orderQty == 1 || this.itemMaster.allowQtyGreaterThanOne == 'T' ) ) {
            showModal('#sfeIternalCustomerModal');
            //angular.element( '#sfeIternalCustomerModal' ).modal( 'show' );
        } else {
            this.processAssign();
        }
    }

    manualAssignCancelClick() {
        if ( this.totalSerialAssign > 0 ) {
            this.warningMessage = this.vari[0].SERIAL_ASSIGN_CANCEL;
            this.assignCancelFlag = true;
            this.focusId = "manualAssignOK";
           // angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            showModal('#sfeSnAssignYesNoModel');
            return;
        } else {
            hideModal('#sfeSnAssignRangeModal');
           // angular.element( '#sfeSnAssignRangeModal' ).modal( 'hide' );
        }
    }

    internalCustomerOkClick () {
        if ( this.simpleValidateInternalCustomerData() ) {
            hideModal('#sfeIternalCustomerModal');
           // angular.element( '#sfeIternalCustomerModal' ).modal( 'hide' );
            this.processAssign();
        }
    }

    simpleValidateInternalCustomerData () {
        if ( this.snSetup.custSnValidate === "N" || this.snSetup.custSnValidate === "O" ) {
            return true; // value not required
        }

        let rowData:any = {};
        for ( let i = 0; i < this.snRangeGridData.length; i++ ) {
            rowData = this.snRangeGridData[i];
            if ( this.isNullOrEmpty( rowData.custSerialNumber ) ) {
                this.warningMessage = this.vari[0].ENTER_VALID_VARIABLE;
                this.warningMessage = this.warningMessage.replace( "%1%", this.vari[0].CUSTOMER_SERIAL_NUMBER );
                showModal('#snAssignWarnModel');
                //angular.element( "#snAssignWarnModel" ).modal( "show" );
                return false;
            }
        }

        return true;
    }

    processAssign () {
        let serialNumberList:any[] = [];
        let rowData:any = {};
        let customerNum = null;
        let agencyCode = null;
        let enterpriseId = null;
        let field;
        if ( this.buildUid ) {
            if ( this.choice == 'C' ) {
                customerNum = this.customerData.customerNumber;
                agencyCode = this.customerData.issuingAgencyCode;
                enterpriseId = this.customerData.enterpriseIdentifier;
                field = "customer";
            } else {
                agencyCode = this.userData.businessUnitObj.issuingAgencyCode;
                enterpriseId = this.userData.businessUnitObj.enterpriseIdentifier;
                field = "businessUnit";
            }
            if ( agencyCode != 'D' || !enterpriseId ) {
                if ( !this.proceedNoUid ) {
                    this.processManualCheck = true;
                    this.focusId = field;
                    this.warningMessage = this.vari[0].NOUID_GENERATION;
                    showModal("#sfeSnAssignYesNoModel");
                   // angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
                    return;
                }
            }
        }
        if ( !this.proceedRevDiff && this.snSetup.checkPartRev == "T" &&
                    !this.isNullOrEmpty( this.workOrderData.partRevision ) &&
                    this.workOrderData.partRevision != this.itemMaster.partRevision ) {
            this.warningMessage = this.vari[0].PART_REV_DOES_NOT_MATCH;
            this.focusId = 'workOrder';
            this.assignRevDiffFlag = true;
            showModal("#sfeSnAssignYesNoModel");
           // angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
            return;
        }

        for ( let i = 0; i < this.snRangeGridData.length; i++ ) {
            // serialNum = this.snRangeGridData[i].serialNumber;
            rowData = this.snRangeGridData[i];
            let uids;
            if (enterpriseId && agencyCode == 'D') {
                uids = this.generateUid(enterpriseId, agencyCode, this.itemMaster.partNumber, rowData.serialNumber);
            } else {
                uids = {
                    "storedUid":       "",
                    "rawUid":          "",
                    "concatenatedUid": ""
                };
            }
            let serialNumObj = {
                "workOrder":        this.workOrderData.workOrder,
                "businessUnit":     this.userData.businessUnit,
                "configCreated":    null,
                "operator":         this.userData.loginId,
                "serialNum":        rowData.serialNumber,
                "partNumber":       this.itemMaster.partNumber,
                "partRevision":     this.itemMaster.partRevision,
                "itemType":         this.itemMaster.itemType,
                "labelPrinted":     "F",
                "custSerialNumber": rowData.custSerialNumber ? rowData.custSerialNumber : "",
                "assetId":          rowData.assetId ? rowData.assetId : "",
                "locateCode":       rowData.locateCode ? rowData.locateCode : "",
                "contract":         rowData.contract ? rowData.contract : "",
                "contractLine":     rowData.contractLine ? rowData.contractLine : "",
                "customerNumber":   rowData.customerNumber ? rowData.customerNumber : "",
                "concatenatedUid":  uids.concatenatedUid,
                "storedUid":        uids.storeUid,
                "rawUid":           uids.rawUid
            };
            serialNumberList.push( serialNumObj );
        }
        this.assignSerialNumbersToWO ( serialNumberList, customerNum );
    }

    getEncodedIssuingAgencyCode (issuingAgencyCode?) {
        switch (issuingAgencyCode) {
            case "D":
                return '17V';
            case "LD":
                return '7L';
            case "UN":
                return '12V';
            case "0":
            case "1":
            case "2":
            case "3":
            case "4":
            case "5":
            case "6":
            case "7":
            case "8":
            case "9":
                return '3V';
            default:
                return '';
        }
    }

    generateUid(enterpriseIdentifier, issuingAgencyCode, partNumber, serialNumber) {
        let uidDelimiter = '\x1D';
        if (this.userData.businessUnitObj.uidDelimiter) {
            uidDelimiter = this.userData.businessUnitObj.uidDelimiter;
        }
        let encodedIssuingAgencyCode = this.getEncodedIssuingAgencyCode();
        return {
            "storedUid":       "[}>06" + encodedIssuingAgencyCode + enterpriseIdentifier + '1P' + partNumber + 'S' + serialNumber,
            "rawUid":          "[)>06" + encodedIssuingAgencyCode + enterpriseIdentifier + uidDelimiter + '1P' + partNumber + uidDelimiter + 'S' + serialNumber + '\x1E\x04',
            "concatenatedUid": "[}>06" + issuingAgencyCode + partNumber + serialNumber
        };
    }

    serialRangeClear () {
        if (!this.currentSerialPattern) {
            this.rangePattern = "";
        }
        this.rangeStart = "";
        this.rangeEnd = "";
    }

    serialRangeRemove () {
        // this.snRangeGridData = [];
        // this.totalSerialAssign = 0;
        let dataGrid = this.sfeSnRangeGridComponent.getGridInstance();
        let rows = dataGrid.getSelectedRowsData();
        for (let row of rows) {
            let index = this.snRangeGridData.indexOf(row);
            if (index != -1) {
                this.snRangeGridData.splice(index, 1);
                this.totalSerialAssign--;
            }
        }
        this.totalSerialAssign = this.snRangeGridData.length;
    }

    addSerialsFromFile () {
        this.invalidSerialRange = false;
        getSerialsFromFile().then((serials: string[]) => {
            if (serials.length) {
                let params = {
                    "serialNumbers":         serials,
                    "preexistSerialNumbers": this.snRangeGridData.map(item => item.serialNumber),
                    "quantity":              -1,
                    "serialPattern":         this.rangePattern,
                    "moduleType":            'G',
                    "partNumber":            this.workOrderData.partNumber,
                    "checkDupPnSn":          this.itemMaster.serialNumberUniqueness,
                    "snUniqueOrSnPn":        this.snSetup.snUniqueOrSnPn,
                    "businessUnit":          this.userData.businessUnit
                };
                this.angularDataService.validateSerialNumbers(params).pipe(map(response => response.body)).subscribe(data => {
                    if (data.message) {
                        switch (data.messageCode) {
                            case 4:
                                this.warningMessage = this.vari[0].SERIAL_ALREADY_EXISTS;
                                this.focusId = 'ARM_StartSn';
                                showModal('#snAssignWarnModel');
                              //  angular.element( '#snAssignWarnModel' ).modal( 'show' );
                                break;
                            default:
                                this.invalidSerialRange = true;
                                this.invalidSerialRangeMessage = this.getVariMessage(data.message);
                                if (data.message == 'SERIAL_IS_TOO_LONG') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                                } else if (data.message == 'SERIAL_DOES_NOT_MATCH_PATTERN') {
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%1%', data.errorSerial);
                                    this.invalidSerialRangeMessage = this.invalidSerialRangeMessage.replace('%2%', data.errorPattern);
                                }
                        }
                    } else {
                        // for (let serial of data.data.serialNumbers) {
                        //     this.snRangeGridData.push({
                        //         "serialNumber": serial
                        //     });
                        // }
                        // this.totalSerialAssign = this.snRangeGridData.length;
                        //user sn setup validations
                        let originalSerialGridData: TraceableElementDTO[] = this.snRangeGridData.concat(this.assignGridData.map(item => ({ serialNumber: item.serialNum })));
                        this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                        this.serialNumbersToAdd = data.serialNumbers;

                        if ( this.assignableSerialLotQty < ( this.serialNumbersToAdd.length + this.snRangeGridData.length ) ) {
                            switch ( this.snGtrThanWoQty ) {
                                case "N": // no message
                                    this.addSerialRangeToGrid();
                                    break;
                                case "M": // warning message
                                    this.serialQtyExceeded = true;
                                    this.warningMessage = this.vari[0].SERIAL_QTY_EXCEEDS_YES_NO;
                                    showModal('#sfeSnAssignYesNoModel');
                                   // angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
                                    break;
                                case "P": // prevent
                                    this.warningMessage = this.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY;
                                    showModal('#snAssignWarnModel');
                                   // angular.element( '#snAssignWarnModel' ).modal( 'show' );
                                    break;
                            }
                        } else {
                            this.addSerialRangeToGrid();
                        }
                    }
                });
            }
        }, (message) => {
            this.invalidSerialRange = true;
            this.invalidSerialRangeMessage = this.getVariMessage(message);
        });
    }

    serialRangeAdd() {
        this.checkIfSerialListDirty(() => this.serialRangeAddInit(), 'RangeAdd');
    }

    serialRangeAddInit () {
        // TODO: Fix hlog usage - $log.info( "serialRangeAdd" );
        // snRangeGridData
        let self = this;

        if ( this.userData.businessUnitObj.activateSnSpecialChars == "T" && !( this.itemMaster.allowSnSpecialChars == 'T' ) ) {
            // check against forbidden characters
            let regExp = this.regexFromCommaList( this.userData.businessUnitObj.specialCharacters );
            if ( regExp.test( this.rangePattern ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                this.focusId = "ARM_SnPattern";
                showModal('#snAssignWarnModel');
                //angular.element( '#snAssignWarnModel' ).modal( 'show' );
                return;
            }
            if ( regExp.test( this.rangeStart ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                this.focusId = "ARM_StartSn";
                showModal('#snAssignWarnModel');
                //angular.element( '#snAssignWarnModel' ).modal( 'show' );
                return;
            }
            if ( regExp.test( this.rangeEnd ) ) {
                let warntext = this.vari[0].INVALID_SPECIAL_CHARS;
                this.focusId = "ARM_EndSn";
                this.warningMessage = warntext.replace( "%1%", this.userData.businessUnitObj.specialCharacters );
                showModal('#snAssignWarnModel');
               // angular.element( '#snAssignWarnModel' ).modal( 'show' );
                return;
            }
        }

        let params = {
            "serialPattern":                     this.rangePattern,
            "startingSerial":                    this.rangeStart,
            "endingSerial":                      this.rangeEnd,
            "quantity":                          0, // let the serial range function determine the Qty being added
            "businessUnit":                      this.userData.businessUnit,
            "moduleType":                        "G",
            "checkDupPnSn":                      this.itemMaster.serialNumberUniqueness,
            "snUniqueOrSnPn":                    this.snSetup.snUniqueOrSnPn,
            "partNumber":                        this.workOrderData.partNumber,
            "checkEndingSnOfItemMasterExceeded": true,
            "endingSnOfItemMaster":              this.itemMaster.endingSerialNumber
        };

        this.angularDataService.getSerialNumberRange( params ).pipe(map(response => response.body)).subscribe( data => {
            // TODO: Fix hlog usage - $log.info( "getSerialNumberRange: ", data );
            if ( data.message ) {
                self.invalidSerialRange = true;
                switch ( data.messageCode ) {
                    case 1: {
                        if (data.message == "SN_MET_ENDING_SN_THRESHOLD") {
                            self.warningMessage = self.vari[0].SN_MET_ENDING_SN_THRESHOLD_MANUAL;
                        } else {
                            let msg = self.vari[0].SN_END_MATCH_EXPECTED;
                            self.warningMessage = msg.replace( "%1%", data.messageText );
                        }
                        break;
                    }
                    case 2: {
                        self.warningMessage = self.vari[0].SN_START_MATCH_PATTERN;
                        break;
                    }
                    case 3: {
                        self.warningMessage = self.vari[0].SN_END_MATCH_PATTERN;
                        break;
                    }
                    case 4: {
                        self.warningMessage = self.vari[0].SERIAL_ALREADY_EXISTS;
                        break;
                    }
                    case 5: {
                        self.warningMessage = data.message + " " + data.messageText;
                        break;
                    }
                    case 6: {
                        self.invalidSerialRangeMessage = self.vari[0][data.message] + " " + data.messageText;
                        break;
                    }
                    default: {
                        self.warningMessage = this.getVariMessage(data.message);
                        break;
                    }
                }
                self.focusId = 'ARM_StartSn';
                showModal('#snAssignWarnModel');
               // angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else {
                let originalSerialGridData: TraceableElementDTO[] = this.snRangeGridData.concat(this.assignGridData.map(item => ({ serialNumber: item.serialNum })));
                this.suppressDuplicateSerials(data.serialNumbers, originalSerialGridData);
                self.serialNumbersToAdd = data.serialNumbers;

                if ( self.assignableSerialLotQty < ( self.serialNumbersToAdd.length + self.snRangeGridData.length ) ) {
                    switch ( self.snGtrThanWoQty ) {
                        case "N": // no message
                            self.addSerialRangeToGrid();
                            break;
                        case "M": // warning message
                            self.serialQtyExceeded = true;
                            self.warningMessage = self.vari[0].SERIAL_QTY_EXCEEDS_YES_NO;
                            showModal('#sfeSnAssignYesNoModel');
                          //  angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
                            break;
                        case "P": // prevent
                            self.warningMessage = self.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY;
                            showModal('#snAssignWarnModel');
                          //  angular.element( '#snAssignWarnModel' ).modal( 'show' );
                            break;
                    }
                } else {
                    self.addSerialRangeToGrid();
                }
            }
        } );
    }

    addSerialRangeToGrid () {
        this.serialNumbersToAdd.forEach( serialNum => {
            let serialNumObj = {
                "serialNumber": serialNum
            };
            this.snRangeGridData.push( serialNumObj );
        } );

        this.totalSerialAssign = this.snRangeGridData.length;
        this.serialNumbersToAdd = [];
    }

    cancelAddSerials () {
        this.serialAddCancel = true;
        this.warningMessage = this.vari[0].SN_ASSIGN_CANCEL_CONTINUE;
        showModal('#sfeSnAssignYesNoModel');
        //angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
    }

    assignSerialNumbersToWO ( serialNumberList, customerNum ) {
        let self = this;

        let params = {
            "workOrder":               this.workOrderData.workOrder,
            "businessUnit":            this.userData.businessUnit,
            "operator":                this.userData.loginId,
            "partNumber":              this.itemMaster.partNumber,
            "partRevision":            this.itemMaster.partRevision,
            "customerNumber":          customerNum,
            "serialAssignments":       serialNumberList,
            "lotQuantity":             serialNumberList.length,
            "userAcceptedAllWarnings": this.userAcceptedWarningMsgs,
            "autoAssigned":            this.autoAssignmentInProgress
        };

        this.serialAssignService.assignSerialNumbersToWO( params ).subscribe ( ( data ) => {
            if ( data.message ) {
                if ( data.messageType == "WARNING" ) { // failed validation check
                    self.handleCustSerialValidationFail( data.message );
                } else {
                    self.warningMessage = this.getVariMessage(data.message);
                    showModal("#snAssignWarnModel");
                }
            } else {
                self.snRangeGridData = [];
                self.workOrderData.partNumber = self.origWoPartNumber;
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
                self.updateHeaderQtys();
                self.enableDisableFields();
                if (self.assignGridData && self.assignGridData.length > 0) {
                    self.autoOpenCreateConfig( self.assignGridData );
                }
            }
        } );
        this.proceedNoUid = false;
        this.proceedRevDiff = false;
    }

    autoGenerateSerialNumbers ( serialNumberList, customerNum ) {
        this.proceedNoUid = false;

        let params = {
            "workOrder":               this.workOrderData.workOrder,
            "businessUnit":            this.userData.businessUnit,
            "operator":                this.userData.loginId,
            "partNumber":              this.itemMaster.partNumber,
            "partRevision":            this.itemMaster.partRevision,
            "customerNumber":          customerNum,
            "serialAssignments":       serialNumberList,
            "lotQuantity":             this.getSerialQtyToAssign(),
            "userAcceptedAllWarnings": this.userAcceptedWarningMsgs
        };

        this.serialAssignService.autoGenerateSerialNumbers( params ).subscribe ( ( data ) => {
            if ( data.message ) {
                this.warningMessage = this.getVariMessage(data.message);
                showModal('#snAssignWarnModel');
                //angular.element( '#snAssignWarnModel' ).modal( 'show' );
            } else {
                this.snRangeGridData = data.serialAssignments;
                for (let i = 0; i < this.snRangeGridData.length; i++) {
                    this.snRangeGridData[i].serialNumber = this.snRangeGridData[i].serialNum;
                }
                if (this.itemMaster.promptCustSnInfo == 'T' && (this.workOrderData.orderQty == 1 || this.itemMaster.allowQtyGreaterThanOne == 'T')) {
                    showModal('#sfeIternalCustomerModal');
                   // angular.element('#sfeIternalCustomerModal').modal('show');
                } else {
                    this.processAssign();
                }
            }
        } );
        this.proceedNoUid = false;
        this.proceedRevDiff = false;
    }

    reassignSerialNumbersToWO ( serialNumberList ) {
        let self = this;

        let params = {
            "workOrder":               this.workOrderData.workOrder,
            "businessUnit":            this.userData.businessUnit,
            "operator":                this.userData.loginId,
            "partNumber":              this.itemMaster.partNumber,
            "partRevision":            this.itemMaster.partRevision,
            "serialAssignments":       serialNumberList,
            "lotQuantity":             this.getSerialQtyToAssign(),
            "userAcceptedAllWarnings": this.userAcceptedWarningMsgs
        };

        this.serialAssignService.reassignSerialNumbersToWO( params ).subscribe ( ( data ) => {
            if ( data.message ) {
                if ( self.vari[0][data.message] ) {
                    self.warningMessage = self.vari[0][data.message];
                    if (data.messageData) {
                        self.warningMessage = self.warningMessage.replace("%1%", data.messageData);
                    }
                    showModal('#snAssignWarnModel');
                   // angular.element( '#snAssignWarnModel' ).modal( 'show' );
                } else {
                    self.warningMessage = data.message;
                    if (data.messageData) {
                        self.warningMessage = self.warningMessage.replace("%1%", data.messageData);
                    }
                    showModal("#snAssignWarnModel");
                   // angular.element( '#snAssignWarnModel' ).modal( 'show' );
                }
            } else {
                self.reassignGridData = [];
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
                self.updateHeaderQtys();
                self.enableDisableFields();
            }
        } );
        this.proceedRevDiff = false;
    }

    handleCustSerialValidationFail ( message ) {
        this.custSerialAssignFailed = true;
        this.userAcceptedWarningMsgs = false;
        if ( this.snSetup.custSnValidate == "L" ) {
            if ( this.snSetup.csnUniqOrSnPn == "P" ) {
                this.warningMessage = this.vari[0].SN_ASSIGN_CUST_PNSN_EXISTS_YESNO;
            } else {
                this.warningMessage = this.vari[0].SN_ASSIGN_CUST_SN_EXISTS_YESNO;
            }
            showModal("#sfeSnAssignYesNoModel");
            //angular.element( '#sfeSnAssignYesNoModel' ).modal( 'show' );
        } else {
            if ( this.snSetup.csnUniqOrSnPn == "P" ) {
                this.warningMessage = this.vari[0].SN_ASSIGN_CUST_PNSN_EXISTS;
            } else {
                this.warningMessage = this.vari[0].SN_ASSIGN_CUST_SN_EXISTS;
            }
            this.warningMessage = this.warningMessage.replace( "%1%", message );
            showModal("#snAssignWarnModel");
           // angular.element( '#snAssignWarnModel' ).modal( 'show' );
        }
    }

    autoOpenCreateConfig ( selectedRows ) {
        if ( this.snSetup && this.snSetup.autoCreateConfiguration === 'T' && this.isConfigurationRequired() && this.workOrderType && this.workOrderType.suppressAutoCreateTc === 'F' ) {
            this.openCreateConfig( selectedRows );
        }
    }

    canCreateConfiguration ( selectedRows ) {
        return ( this.canEditThisPage && this.isConfigurationRequired() && this.snPwadmin.allowCreateNewConfig === 'T' && this.hasAllSerialsWithoutConfiguration( selectedRows ) );
    }

    hasAllSerialsWithoutConfiguration ( selectedRows ) {
        let createConfig = true;
        for ( let i = 0; i < selectedRows.length && createConfig; i++ ) {
            createConfig = selectedRows[i].configCreated === 'T' ? false : true;
        }
        if ( createConfig && selectedRows.length == 0 ) {
            createConfig = false;
        }
        return createConfig;
    }

    isConfigurationRequired () {
        if ( this.itemMaster && this.itemMaster.configurationRequired === 'T' ) {
            return true;
        } else {
            return false;
        }
    }

    resetCreateConfigData () {
        this.tccData.workOrder = this.workOrderData.workOrder;
        this.tccData.partNumber = this.workOrderData.partNumber;
        this.tccData.partRevision = this.workOrderData.partRevision ? this.workOrderData.partRevision : (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        this.tccData.serialNumber = '';
        this.tccData.serialNumberList = [];
        this.tccData.quantity = 1;
        this.tccData.lotCode = '';
        this.tccData.dateCode = '';
        this.tccData.heatCode = '';
        this.tccData.traceCode = '';
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        this.tccData.operationCode = '';
        this.tccData.serialNumberList = [];
    }

    openCreateConfigManual () {
        let dataGrid = this.sfeSnAssignGridComponent.getGridInstance();
        let selectedRows = dataGrid.getSelectedRowsData();
        this.initCreateConfig( selectedRows );
        showModal('#sfeSnCreateConfigModal');
        //angular.element( '#sfeSnCreateConfigModal' ).modal( 'show' );
    }

    openCreateConfig ( selectedRows ) {
        this.initCreateConfig( selectedRows );
        showModal('#sfeSnCreateConfigModal');
       // angular.element( '#sfeSnCreateConfigModal' ).modal( 'show' );
    }

    initCreateConfig ( selectedRows ) {
        //check for Part Revision
        this.createConfigRowsData = selectedRows;
        this.startCreateConfig();
    }

    startCreateConfig () {
        let selectedRows = this.createConfigRowsData;
        this.tccData.workOrder = this.workOrderData.workOrder;
        this.tccData.partNumber = this.workOrderData.partNumber;
        this.tccData.partRevision = this.workOrderData.partRevision ? this.workOrderData.partRevision : this.snSetup ? this.snSetup.substPartRev : 'N/A';
        this.tccData.serialNumberList = [];
        //When qty = 1 and workOrdser is serialized
        if ( selectedRows.length == 1 && selectedRows[0].serialNum ) {
            this.tccData.serialNumber = selectedRows[0].serialNum;
            this.tccData.serialNumberList.push( this.tccData.serialNumber );
            //this.lookUpUIElementById.tccSerialNumber.isVisible = true;
        } else if ( selectedRows ) {
            this.tccData.serialNumber = "";
            for ( let key in selectedRows ) {
                if ( selectedRows[key].serialNum ) {
                    this.tccData.serialNumberList.push( selectedRows[key].serialNum );
                }
            }
        }
        this.tccData.quantity = 1;
        this.tccData.lotCode = '';
        this.tccData.dateCode = '';
        this.tccData.heatCode = '';
        this.tccData.traceCode = '';
        this.lookUpUIElementById.tccOperationCode.isRequired = this.snSetup && this.snSetup.operationValidate == 'V' ? true : false;
        if ( this.snSetup && this.snSetup.activateTraceItemConfig == 'T' ) {
            //TODO enable this in future sprint as per req WR-III-35482-0107.15
            this.lookUpUIElementById.tccLotCode.isReadOnly = true;
            this.lookUpUIElementById.tccDateCode.isReadOnly = true;
            this.lookUpUIElementById.tccHeatCode.isReadOnly = true;
            this.lookUpUIElementById.tccTraceCode.isReadOnly = true;
            this.lookUpUIElementById.tccReceiverNum.isReadOnly = true;
        } else {
            this.lookUpUIElementById.tccLotCode.isReadOnly = false;
            this.lookUpUIElementById.tccDateCode.isReadOnly = false;
            this.lookUpUIElementById.tccHeatCode.isReadOnly = false;
            this.lookUpUIElementById.tccTraceCode.isReadOnly = false;
            this.lookUpUIElementById.tccReceiverNum.isReadOnly = false;
        }
        this.tccData.useTraceBom = 'T';
        this.tccData.usePickList = 'T';
        this.tccData.ulComments = '';
        this.getUserPreference().then( () => {
            if ( this.enableDefaultOperationCodeForNewTC && this.promptWhenSNAssignTCCreateIsInited ) {
                this.warningMessage = this.vari[0].USE_DEFAULT_OPERATION_CODE_FOR_TC;
                showModal('#warningMessYesNoSerialAssign');
            } else if ( this.enableDefaultOperationCodeForNewTC ) {
                this.useDefaultOpCode( true );
            } else if ( !this.enableDefaultOperationCodeForNewTC ) {
                this.useDefaultOpCode( false );
            }
        } );
    }

    retrievePartRev () {
        let params = {
            "loginId":      this.userData.loginId,
            "workOrder":    this.workOrderData.workOrder,
            "partNumber":   this.workOrderData.partNumber,
            "businessUnit": this.userData.businessUnit,
            "partRevision": this.workOrderData.partRevision
        };
        return this.serialAssignService.getConfigurationPartRev( params ).subscribe( data =>{
            this.configurationPartRev = data.partRev ? data.partRev : this.snSetup.substPartRev;
            if ( data.message ) {
                if ( data.message == "NO_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    showModal("#noTcBomWarningMessYesNo");
                } else if ( data.message == "SINGLE_TC_BOM_FOUND" ) {
                    this.partRevWarningMessage = this.vari[0].SINGLE_TC_BOM_FIND_WANT_TO_YES_NO;
                    this.partRevWarningMessage = this.partRevWarningMessage.replace( "%1%", this.configurationPartRev );
                    showModal("#singleTcBomWarningMessYesNo");
                } else if ( data.message == "MULTIPLE_TC_BOM_FOUND" ) {
                    this.snBOMUpperList = data.snBOMUpperList;
                    this.multipleTCBom = true;
                    if (this.snBOMUpperList.length > 0) {
                        if (this.hasOnlyOneExactMatchingBom()) {
                            this.createConfig(true);
                        } else {
                            //angular.element( '#bomPartRevisionModal' ).modal( 'show' );
                            showModal("#bomPartRevisionModal");
                           this.bomPartRevGridComponent.getGridInstance().clearSelection();
                           this.bomPartRevGridComponent.getGridInstance().selectRows([this.snBOMUpperList[0]], false);
                            this.configurationPartRev = this.snBOMUpperList[0].ulPartRev;
                        }
                    }
                } else {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal("#warningMess");
                   // angular.element( '#warningMess' ).modal( 'show' );
                }
            } else {
                this.createTCConfig();
            }
        } );
    }

    hasOnlyOneExactMatchingBom() {
        return this.snBOMUpperList.length == 1
                && this.snBOMUpperList[0].ulPartNumber == this.workOrderData.partNumber
                && this.snBOMUpperList[0].ulPartRev == this.workOrderData.partRevision
                && this.snBOMUpperList[0].workOrder == this.workOrderData.workOrder ;
    }

    noTcBomModalResponseYes () {
        this.onlyCreateSNUpper = true;
        this.createTCConfig();
    }

    noTcBomWarningResponse () {
        hideModal('#noTcBomWarningMessYesNo');
        hideModal('#sfeSnCreateConfigModal');
    }

    singleTcBomWarningResponse () {
        hideModal('#singleTcBomWarningMessYesNo');
        hideModal('#sfeSnCreateConfigModal');
    }

    singleTcBomModalResponseYes () {
        this.createTCConfig();
    }

    getUserPreference () {
        let params = {
            "loginId": this.userData.loginId,
        };
        return firstValueFrom(this.angularDataService.getUserPref( params ).pipe(map(response => response.body))).then( result =>{
            if ( result.ldata ) {
                let userPrefdata = JSON.parse( result.ldata );
                this.enableDefaultOperationCodeForNewTC = userPrefdata.enableDefaultOperationCodeForNewTC;
                this.defaultOperationCode = userPrefdata.defaultOperationCode;
                this.promptWhenSNAssignTCCreateIsInited = userPrefdata.promptWhenSNAssignTCCreateIsInited;
            } else {
                this.enableDefaultOperationCodeForNewTC = false;
                this.defaultOperationCode = '';
                this.promptWhenSNAssignTCCreateIsInited = false;
            }
        } );
    }

    useTraceableBOM ( confirmUse ) {
        if ( !confirmUse ) {
            this.tccData.useTraceBom = "F";
        } else {
            this.tccData.useTraceBom = "T";
        }
        hideModal('#warningMessYesNoUseTraceableBom');
        this.createConfig( true );
    }

    useDefaultOpCode ( confirmUse ) {
        if ( !confirmUse || !this.defaultOperationCode || this.defaultOperationCode === "") {
            this.tccData.operationCode = this.snSetup.defaultOpcodeConfig;
        } else {
            this.tccData.operationCode = this.defaultOperationCode;
        }
        hideModal('#warningMessYesNoSerialAssign');
        //angular.element( '#warningMessYesNoSerialAssign' ).modal( 'hide' );
    }

    createTCConfig () {
        // TODO: Fix hlog usage - $log.info( "createTCConfig" );
        this.createConfig();
    }

    createConfig ( useTraceableBomConfirmed? ) {
        // TODO: Fix hlog usage - $log.info( "createConfig" );
        //Ask user to use traceable config BOM
        if ( !useTraceableBomConfirmed ) {
            if ( this.tccData.useTraceBom === 'F' && this.snPwadmin.promptUserForBom === 'T' ) {
                showModal('#warningMessYesNoUseTraceableBom');
                this.warningMessage = this.vari[0].DO_YOU_WANT_TO_USE_BOM;
                return;
            }
        }
        let params = lodash.cloneDeep( this.tccData );
        if ( this.bomPartRevExits ) {
            params.partRevision = this.BOMPartRevRowSelectedData.ulPartRev;
            this.bomPartRevExits = false;
        } else {
            params.partRevision = this.workOrderData.partRevision ? this.workOrderData.partRevision : (this.snSetup ? this.snSetup.substPartRev : 'N/A');
        }
        params.skipOperationCodeValidation = this.skipOperationCodeValidation ? this.skipOperationCodeValidation : false;
        params.skipBomUpperLevelValidation = this.skipBomUpperLevelValidation ? this.skipBomUpperLevelValidation : false;
        params.onlyCreateSNUpper = this.onlyCreateSNUpper ? this.onlyCreateSNUpper : false;
        params.loginId = this.userData.loginId;
        params.businessUnit = this.userData.businessUnit;
        let self = this;
        this.serialAssignService.createTc( params ).subscribe ( ( data ) => {
            // TODO: Fix hlog usage - $log.info( "createTc: ", data );
            if ( data.message ) {
                if ( data.message == "INVALID_OPERATION_CODE" ) {
                    if ( self.snSetup.operationValidate === 'V' || self.snSetup.operationValidate === 'N' ) {
                        self.validationWarningMessage = self.vari[0].WARNING_ENTER_VALID_OPERATION_CODE;
                        self.tccData.operationCode = "";
                        self.operationCodeField = true;
                        showModal('#validationWarningMess');
                    } else if ( self.snSetup.operationValidate === 'L' ) {
                        self.validationWarningMessage = self.vari[0].SOFT_OPERATION_CODE_YES_NO;
                        self.operationCodeField = true;
                        showModal('#validationWarningMessYesNo');
                    } else {
                        self.validationWarningMessage = self.vari[0].INVALID_OPERATION_CODE;
                        showModal('#validationWarningMess');
                    }
                } else if ( data.message == "NO_TRACEABLE_BOM_FOR_PN" ) {
                    self.validationWarningMessage = self.vari[0].NO_TC_BOM_FIND_WANT_TO_YES_NO;
                    self.NO_TRACEABLE_BOM_FOR_PN = true;
                    showModal('#validationWarningMessYesNo');
                } else {
                    self.warningMessage = this.getVariMessage( data.message );
                    showModal('#snAssignWarnModel');
                }
            } else {
                hideModal('#sfeSnCreateConfigModal');
               // openTabFunction('click', 'serialAssign');
                //angular.element('#snAssign').trigger('click');
                let  element: HTMLElement = document.getElementById('snAssign') as HTMLElement;
                element.click();
               // $('#snAssign').trigger('click');
                self.assignGridData = data.assignedSerialNumberList ? data.assignedSerialNumberList : [];
            }
        } );
    }

    cancelPartRevSelect () {
        hideModal("#bomPartRevisionModal");
        hideModal("#sfeSnCreateConfigModal");
    }

    partRevFromModal () {
        this.createConfig(true);
    }

    warningResponse () {
        if ( this.operationCodeField ) {
            if ( this.snSetup.operationValidate === 'L' ) {
                // angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
                //     $( '#operationCode' ).focus();
                // } );
            } else {
                // angular.element( '#validationWarningMess' ).on( 'hidden.bs.modal', ( e ) => {
                //     $( '#operationCode' ).focus();
                // } );
            }
            this.tccData.operationCode = "";
            this.skipOperationCodeValidation = false;
            this.operationCodeField = false;
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            hideModal('#validationWarningMessYesNo');
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = false;
        }
    }

    modalResponseYes () {
        if ( this.operationCodeField ) {
            // angular.element( '#validationWarningMessYesNo' ).on( 'hidden.bs.modal', ( e ) => {
            //     $( '#operationCode' ).blur();
            // } );
            this.skipOperationCodeValidation = true;
            this.operationCodeField = false;
        }
        if ( this.NO_TRACEABLE_BOM_FOR_PN ) {
            hideModal('#validationWarningMessYesNo');
            this.NO_TRACEABLE_BOM_FOR_PN = false;
            this.skipBomUpperLevelValidation = true;
            this.createConfig(true);
        }
    }

    setReassignModified () {
        // TODO: Fix hlog usage - $log.info('setReassignModified');
        this.reassignModified = ( this.reassignGridData.length > 0 );
        this.reassignCount = this.reassignGridData.length;
    }

    validateReassignRow ( row, defer, e ) {
        // TODO: Fix hlog usage - $log.info( "validateReassignRow" );
        let self = this;
        row.serialNumber = row.serialNumber.toUpperCase();
        row.partNumber = row.partNumber.toUpperCase();
        let params = {
            "serialnum":    row.serialNumber,
            "partNumber":   row.partNumber,
            "businessUnit": this.userData.businessUnit
        };
        return this.angularDataService.getGSerialAssignRecord( params ).pipe(map(response => response.body)).subscribe( data => {
            if ( data.message ) {
                self.warningMessage = data.message;
                showModal("#snAssignWarnModel");
                defer.reject( "Attempting to Validate Reassign record" );
                e.cancel = true;
            } else {
                if ( (data.serialAssign && data.serialAssign.workOrder != "") || (this.snSetup.snValidate === 'O' || (this.snSetup.snValidate === 'L' && this.softValidateReassignRowConfirm)) ) {
                    this.softValidateReassignRowConfirm = false;
                    this.softValidateReassignRowFunc = null;
                    let cntExceeded = ( self.getSerialQtyToAssign() <= self.reassignGridData.length );
                    if ( self.snGtrThanWoQty == "P" && cntExceeded ) {
                        self.warningMessage = self.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY;
                        showModal('#snAssignWarnModel');
                        defer.reject( self.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY );
                    } else {
                        if (data.serialAssign && data.serialAssign.workOrder) {
                            row.prevWorkOrder = data.serialAssign.workOrder;
                        }
                        defer.resolve();
                    }
                } else {
                    if (this.snSetup.snValidate === 'V') {
                        self.warningMessage = self.vari[0].PLEASE_ENTER_A_VALID_SERIAL_NUMBER_PART_NUMBER_COMBINATION_BEFORE_CONTINUING;
                        showModal('#snAssignWarnModel');
                        defer.reject( self.warningMessage );
                    } else {
                        this.softValidateReassignRowFunc = () => {
                            this.validateReassignRow(row, defer, e);
                        };
                        this.softValidateReassignRow = true;
                        this.warningMessage = self.vari[0].THE_SERIAL_NUMBER_PART_NUMBER_COMBINATION_ENTERED_DOES_NOT_EXIST_DO_YOU_WANT_TO_CONTINUE;
                        showModal("#sfeSnAssignYesNoModel");
                    }
                }
            }
        } );
    }

    reassignCancelClick () {
        this.reassignGridData = [];
        this.setReassignModified();
    }

    reassignApplyClick () {
        let cntExceeded = ( this.getSerialQtyToAssign() < this.reassignGridData.length );
        this.reassignQtyExceeded = false;

        if ( !this.proceedRevDiff && this.snSetup.checkPartRev == "T" &&
                !this.isNullOrEmpty( this.workOrderData.partRevision ) &&
                this.workOrderData.partRevision != this.itemMaster.partRevision ) {
            this.warningMessage = this.vari[0].PART_REV_DOES_NOT_MATCH;
            this.focusId = 'workOrder';
            this.reassignRevDiffFlag = true;
            showModal('#sfeSnAssignYesNoModel');
            return;
        }
        if ( cntExceeded ) {
            switch ( this.snGtrThanWoQty ) {
                case "N": // no message
                    this.applyReassignUpdate();
                    break;
                case "M": // warning message
                    this.reassignQtyExceeded = true;
                    this.warningMessage = this.vari[0].SERIAL_QTY_EXCEEDS_YES_NO;
                    showModal('#sfeSnAssignYesNoModel');
                    break;
                case "P": // prevent
                    this.warningMessage = this.vari[0].SERIAL_QTY_MUST_BE_LESS_THAN_WO_QTY;
                    showModal('#snAssignWarnModel');
                    break;
            }
        } else {
            this.applyReassignUpdate();
        }
    }

    applyReassignUpdate () {
        let serialNumberList:any[] = [];
        let rowData:any = {};

        for ( let i = 0; i < this.reassignGridData.length; i++ ) {
            rowData = this.reassignGridData[i];
            let serialNumObj = {
                "workOrder":        this.workOrderData.workOrder,
                "businessUnit":     this.userData.businessUnit,
                "configCreated":    null,
                "operator":         this.userData.loginId,
                "serialNum":        rowData.serialNumber,
                "partNumber":       rowData.partNumber,
                "partRevision":     this.itemMaster.partRevision,
                "itemType":         this.itemMaster.itemType,
                "labelPrinted":     "F",
                "custSerialNumber": "",
                "assetId":          "",
                "locateCode":       "",
                "contract":         "",
                "contractLine":     "",
                "customerNumber":   "",
                "concatenatedUid":  "",
                "storedUid":        ""
            };
            serialNumberList.push( serialNumObj );
        }
        this.reassignSerialNumbersToWO ( serialNumberList );
    }

    // ToDo: rjw 6/21/18 requirements missing for the functionality of this button.  Discuss w/Badri & Jim, deferred. Unsure if we even need this any longer
    // openSerialRangeReassign () {
    // }

    openZoomMemoForm ( element ) {
        this.zoomElement = element;
        showModal('#zoomMemo');
        this.tipZoomMemoFormComponent.openZoomMemoForm(this.zoomElement);
    }

    openTab(event: ValueChangedEvent, id: string, specificTab?: string) {
        openTabFunction(event, id, specificTab);
    }
}

