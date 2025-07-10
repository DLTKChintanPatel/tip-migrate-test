// LINT_TAG 7FDFF05528676F1B8755AFE528BD6881FB8A3C12EE75984A3A8D870FB22475F9
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import BaseComponentController from '../../baseComponent.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MdRoutingService } from './mdRouting.service';
import { AngularDataService } from '../../../common/dataservice/angularDataService.service';
import { MdRoutingDomain } from './mdRouting.domain';
import { StateParams, UIRouter } from '@uirouter/core';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { map } from 'rxjs/operators';
import { hideModal, showModal } from '../../../utils/htmlComponentUtils';
import { isNullOrEmptyString } from '../../../utils/objectUtils';
import { pwAdminRequestDTO } from '../../../common/dataservice/dto/pwAdminRequestDTO.model';
import { TipGridColumn, TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { GridHelper } from '../../tipBasicComponents/grid/gridHelper.util';
import { MdRoutingCommonController } from './mdRoutingCommon.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';

@Component({
    selector: 'md-routing',
    templateUrl: './mdRouting.html',
})
export class MdRoutingComponent extends MdRoutingCommonController implements OnInit, OnDestroy {
    domain: MdRoutingDomain;
    mdRoutingService: MdRoutingService;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxService;
    tipSharedService: TipSharedService;
    selectFirstRouteHistory: boolean;
    continueModelGen: any[];
    isBUOracleERPIntegrated: Promise<boolean>;
    newRouteCode: any;
    newRouteCodeNumber: any;
    copyRoute: any;
    newRouteCodeDesc: any;
    mrpRouteRev: any;
    historyRouteCodeGridData: any[];
    historyRouteCodeGridContainer: string;
    historyRouteCodeGenericName: string;
    historyRouteCodeGridConfig: TipGridConfig<any>;
    historyOpStepsGridData: any[];
    historyOpStepsGridContainer: GRID_CONTAINERS_GENERIC_NAMES;
    historyOpStepsGenericName: GRID_CONTAINERS_GENERIC_NAMES;
    historyOpStepsGridConfig: TipGridConfig<any>;
    @ViewChild('historyRouteCodeGridComponent')  historyRouteCodeGridComponent: GridComponent;
    @ViewChild('historyOpStepGridComponent') historyOpStepGridComponent: GridComponent;
    historyGridRouteHelper: GridHelper;
    historyGridOpStepHelper: GridHelper;

    constructor(mdRoutingService : MdRoutingService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, public notificationService: NotificationService){
        super("mdRouting", angularDataService, uiRouter, mdRoutingDomain,  tipSharedService);
   
        this.domain = mdRoutingDomain;
        this.angularDataService = angularDataService;
        // this.$stateParams = $stateParams;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingService = mdRoutingService;
        this.vari = this.angularDataService.returnLanguage();
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.selectFirstRouteHistory = false;
        this.tipSharedService = tipSharedService;

        if(!this.domain.routingData){
            this.domain.routingData = {};
            this.domain.routingData.routeCode = {};
        }

        if ( !this.vari ) {
            this.initLanguage();
        }

        if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("app.masterdata.mdrouting")){
            this.getSfeSetup();
        }

        this.isBUOracleERPIntegrated = this.getBUIntegratedInterfaceInfo("ORACLE");

        //var self = this;
        let stateParams = this.tipSharedService.uiRouter.globals.params;
        this.getAccessTypeForCurrentModule(stateParams);
        this.validateUnAuthorizedAccessByAccessType(this.domain.accessType, "NOT_AUTHORIZED_ROUTING");
        
        if ( this.domain.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        }

        if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("app.masterdata.mdrouting")) {
            this.domain.recordEdited = false;
            this.domain.newRecord = false;
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
        this.domain.clear();
    }

    ngOnInit(): void {
        super.onInit();
        this.domain.onBusinessUnitUpdated(this.userData);
    }

    ngAfterViewInit(): void{
        this.historyGridRouteHelper = new GridHelper(this.angularDataService, this.historyRouteCodeGridContainer, this.historyRouteCodeGenericName, this.historyRouteCodeGridComponent.getGridInstance());
        this.historyGridOpStepHelper = new GridHelper(this.angularDataService, this.historyOpStepsGridContainer, this.historyOpStepsGenericName, this.historyOpStepGridComponent.getGridInstance());
    }


    getAccessTypeForCurrentModule(stateParams: StateParams) {
        this.domain.screenIsViewOnly = false;
       // let stateParams = this.tipSharedService.uiRouter.globals.params;
        //this.domain.accessType = this.userData.menuAccessMap.MDfrmRouting953 ? this.userData.menuAccessMap.MDfrmRouting953.accessType : 'V';
        
        if (stateParams && stateParams.accessType) {
            this.domain.accessType = stateParams.accessType;
        }
    }

   navigationClicked(data): void {
        this.selectGridRow(data)
    }

    selectGridRow(data): void {
        if (data.index > -1) {
            this.domain.currentRecordIndex = data.index;
            this.domain.selectedRoutingIndex = data.index;
            this.setRecord(this.domain.getListGridHeaderPageResults()[data.index]);
            // if (!this.tipSharedService.stateInfoService.getCurrentState().includes('mdroutinglist')) {
            //     this.domain.dispatchEvent("ROUTING_CHANGED");
            // }
        }
    }

    isHidden() {
        if (this.tipSharedService.stateInfoService.getCurrentState() == 'app.masterdata.mdrouting.mdroutingquery' || this.tipSharedService.stateInfoService.getCurrentState() == 'app.masterdata.mdrouting.mdroutinglist') {
            return true;
        } else {
            return false;
        }
    }

    setRecord(routingRecord: any): void {
        console.log("Setting routing record:", routingRecord);
        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.unsubscribeRecord(this.domain.routingData.routeCode.grouteCodePk, this.notificationService, this.domain);
        }
        this.domain.selectedRouting = routingRecord;
        this.domain.currentSelectedRecord = routingRecord;
        this.domain.recordEdited = false;
        //this.domain.dispatchEvent('ROUTING_CHANGED');
        //this.updateRoutingHeaderInfo(routingRecord);
        this.getRouteCodeData(this.domain.selectedRouting);
    }

 

    getRouteCodeData(routeData, onClick?) {
        if ( routeData ) {
            let params = {
                "businessUnit":      routeData.businessUnit,
                "routeCode":         routeData.routeCode,
                "alternate":         routeData.alternate,
                "routingSequenceId": routeData.routingSequenceId,
                "routeNumber":       routeData.routeNumber,
                "planNumber":        routeData.planNumber,
                "planRevision":      routeData.planRevision,
                "rStatus":           this.domain.active ? "A" : "I",
                "mrpRouteRev":       routeData.mrpRouteRev,
                "ignoreRouteRev":    true
            };
            this.angularDataService.getRoutingData(params).pipe(map(response => response.body ))
                .subscribe(data => {
                    $log.info('routingList: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal("#generalRoutingWarningModal");
                    } else {
                        this.domain.routingData = data;
                        this.domain.selectedRouting = data;
                        this.domain.currentSelectedRecord = data;
                        if (this.domain.accessType == "V" || (this.domain.routingData && this.domain.routingData.routeCode && this.domain.routingData.routeCode.businessUnit != this.userData.businessUnit)) {
                            this.domain.screenIsViewOnly = true;
                        } else {
                            this.domain.screenIsViewOnly = false;
                        }
                        // this.setScreenViewOnly(this.domain.routingData.routeCode);
                        if (onClick) {
                            this.navigateToRouteTab();
                        } else {
                            if (!this.tipSharedService.stateInfoService.getCurrentState().includes('mdroutinglist')) {
                                this.domain.dispatchEvent("ROUTING_CHANGED");
                            }
                        }
                    }
                });
        }
    }

    getSfeSetup() {
        let params: pwAdminRequestDTO = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.angularDataService.getSFEPwAdmin(params).pipe(map(response => response.body ))
            .subscribe(data => {
                if (isNullOrEmptyString(data.message)) {
                    this.domain.sfeSetup = data.sfePwAdmin;
                    this.domain.alwEditRouteInspStepOnly = lodash.get(this.domain, "sfeSetup.alwEditRouteInspStepOnly", "F") == "T";
                }
            });
    }

    navigateToListTab() {
        this.uiRouter.stateService.go('app.masterdata.mdrouting.mdroutinglist');
    }

    navigateToRouteTab() {
        this.uiRouter.stateService.go('app.masterdata.mdrouting.mdroutingroute');
    }


    //navigation
    // prevRecord() {
    //     this.domain.selectedRoutingIndex--;
    //     this.setRecord();
    // }

    // nextRecord() {
    //     this.domain.selectedRoutingIndex++;
    //     this.setRecord();
    // }


    // firstRecord() {
    //     this.domain.selectedRoutingIndex = 0;
    //     this.setRecord();
    // }

    // lastRecord() {
    //     this.domain.selectedRoutingIndex = this.domain.gridDataResults.length - 1;
    //     this.setRecord();
    // }

    // setRecord(): void {
    //     if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
    //         this.unsubscribeRecord(this.domain.routingData.routeCode.grouteCodePk, this.notificationService, this.domain);
    //     }
    //     this.domain.selectedRouting = this.domain.gridDataResults[this.domain.selectedRoutingIndex];
    //     this.getRouteCodeData(this.domain.selectedRouting);
    // }



    allowFirst() {
        if (this.domain.recordEdited == true) {
            return false;
        }
        const currentIndex = this.domain.getCurrentNavigationIndex();
        return currentIndex > 0;
    }

    allowPrev() {
       return !this.domain.recordEdited
    }

    allowNext() {
        return !this.domain.recordEdited
    }

    allowLast() {
        if (this.domain.recordEdited == true) {
            return false;
        }
        const navigationResults = this.domain.getCurrentNavigationResults();
        const currentIndex = this.domain.getCurrentNavigationIndex();
        return navigationResults.length > 0 && currentIndex < (navigationResults.length - 1);
    }

    //Hide navigation on list tab
    isNavigationHidden(): boolean {
        const currentState = this.tipSharedService.stateInfoService.getCurrentState();
        // Hide navigation on list, query, and initial routing state
        if (currentState === 'app.masterdata.mdrouting.mdroutinglist' || 
            currentState === 'app.masterdata.mdrouting.mdroutingquery' ||
            currentState === 'app.masterdata.mdrouting') {
            return true;
        }
        return false;
    }

    allowCreate() {
        let result = true;
        if (this.domain.accessType != "E"
            || this.domain.recordEdited == true
            || this.domain.active == false) {
           
            result = false;
        }
        return result;
    }

    allowDelete() {
        let result = true;
        if (this.domain.recordEdited == true || this.domain.active == false) {
            result = false;
        }
        return result;
    }

    allowCopy() {
        let result = false;
        if (this.domain.recordEdited != true && this.domain.routingData && this.domain.routingData.routeCode
                && this.domain.routingData.routeCode.planApprovalStatus == 'APPROVED' && this.domain.active != false) {
            result = true;
        }
        return result;
    }

    validateNewRouteCodeData() {
        let warningMessage = "";
        if (!this.newRouteCode || !this.newRouteCode.trim()) {
            warningMessage = this.vari[0].PLEASE_ENTER_NEW_ROUTE_CODE_BEFORE;
        } else if (!this.newRouteCodeNumber) {
            warningMessage = this.vari[0].PLEASE_ENTER_NEW_ROUTE_NUMBER_BEFORE;
        }
        if (warningMessage) {
            this.warningMessage = warningMessage;
            showModal("#generalRoutingWarningModal");
            return false;
        }
        return true;
    }

    copyRouting() {
        if (this.validateNewRouteCodeData()) {
            this.domain.newRecord = true;
            this.domain.recordEdited = true;
            this.domain.selectedRouting = {};
            this.copyRoute.routeRev = 1;
            this.copyRoute.whoModified = this.userData.loginId;
            this.copyRoute.routingSequenceId = 0;
            this.copyRoute.routeCode = this.newRouteCode;
            this.copyRoute.routeNumber = this.newRouteCodeNumber;
            this.copyRoute.routeDesc = this.newRouteCodeDesc;
            this.copyRoute.mrpRouteRev = this.mrpRouteRev;
            // this.domain.routingData.routeCode.routeRev = 1;
            // this.domain.routingData.routeCode.whoModified = this.userData.loginId;
            // this.domain.routingData.routeCode.routingSequenceId = 0;
            // this.domain.routingData.routeCode.routeCode = this.newRouteCode;
            // this.domain.routingData.routeCode.routeNumber = this.newRouteCodeNumber;
            // this.domain.routingData.routeCode.routeDesc = this.newRouteCodeDesc;
            //this.Scope.$broadcast('ROUTING_CREATE');
            //this.navigateToRouteTab()
            this.saveCopy();
        }
    }

    openCopyRouting() {
        this.newRouteCode = "";
        this.newRouteCodeDesc = "";
        this.newRouteCodeNumber = "";
        this.mrpRouteRev = null;
        this.copyRoute = lodash.cloneDeep(this.domain.routingData.routeCode);
        this.copyRoute.planNumber = null;
        this.copyRoute.planRevision = null;
        showModal("#copyRouteCodeModal");
       // angular.element('#copyRouteCodeModal').modal('show');
    }

    saveCopy () {
        let copyOperationSteps = lodash.cloneDeep(this.domain.routingData.operationSteps);
        if (copyOperationSteps != null && copyOperationSteps.length > 0) {
            copyOperationSteps.forEach(item => {
                item.planNumber = null;
                item.planRevision = null;
            });
        }
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "isNew":          true,
            "routeCode":      this.copyRoute,
            "operationSteps": copyOperationSteps
        };
        this.angularDataService.saveUpdateRouting( params ).pipe(map(response => response.body ))
            .subscribe( data => {
                $log.info( 'routingList: ', data );
                if ( data.message ) {
                    if ( data.message == "DUPLICATE_ROUTING" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_ROUTING;
                        showModal("#generalRoutingWarningModal");
                    } else if ( data.message == "ROUTING_HISTORY_EXISTS" ) {
                        this.warningMessage = this.vari[0].ROUTING_HISTORY_EXISTS;
                        showModal("#generalRoutingWarningModal");
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal("#generalRoutingWarningModal");
                    }
                } else {
                    let routeCode = data.routeCode;
                    if (this.domain.newRecord) {
                        this.domain.routingList.push(routeCode);
                        this.domain.gridDataResults.push(routeCode);
                        this.domain.selectedRoutingIndex = this.domain.gridDataResults.length - 1;
                    } else {
                        let index = this.domain.routingList.indexOf(this.domain.selectedRouting);
                        if (index != -1) {
                            this.domain.routingList.splice(index, 1, routeCode);
                        }
                        this.domain.gridDataResults[this.domain.selectedRoutingIndex] = routeCode;
                    }
                    this.domain.selectedRouting = routeCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                    hideModal("#copyRouteCodeModal");
                    this.domain.dispatchEvent('ROUTING_CHANGED_AND_GRID_UPDATED');
                }
            } );
    }

    createRouting() {
        this.domain.selectedRouting = null;
        this.domain.routingData = {};
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.screenIsViewOnly = false;
        this.domain.isRouteReadOnly = false;
        this.domain.routingData.routeCode = {
            "routeRev":           1,
            "whoModified":        this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "workOrder":          "N/A",
            "supersedePrev":      "F",
            "routingSequenceId":  0,
            "routeType":          "S",
            "routeReleased":      "T",
            "routeNumber":        1,
            "planApprovalStatus": "APPROVED"
        };
        // this.setScreenViewOnly(this.domain.routingData.routeCode);
        this.domain.dispatchEvent("ROUTING_CREATE");
    }

    requestSave() {
        if (this.domain.newRecord) {
            this.saveRouting();
        } else {
            this.warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
           // this.continueModelGen = this.saveRouting;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveRouting();
                } 
            });
        }
    }

    requestDelete() {
        this.warningMessage = this.vari[0].DELETE_ROUTING;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRouting();
            } 
        });
    }

    modelYes() {
      //  this.continueModelGen();
    }

    saveRouting() {
        this.domain.dispatchEvent('ROUTING_SAVE');
    }

    deleteRouting() {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         this.domain.selectedRouting.routeCode,
            "routeRev":          this.domain.selectedRouting.routeRev,
            "alternate":         this.domain.selectedRouting.alternate,
            "routingSequenceId": this.domain.selectedRouting.routingSequenceId,
            "planNumber":        this.domain.selectedRouting.planNumber,
            "planRevision":      this.domain.selectedRouting.planRevision,
            "mrpRouteRev":       this.domain.selectedRouting.mrpRouteRev
        };
        this.angularDataService.deleteRoutingData(params).pipe(map(response => response.body ))
            .subscribe(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#generalRoutingWarningModal');
                } else {
                    //this.removeFromGrid();
                    this.domain.setDeletionPerformed(true,this.domain.selectedRouting.grouteCodePk);
                     if (this.uiRouter.globals && this.uiRouter.globals.current && this.uiRouter.globals.current.name?.includes("app.masterdata.mdrouting.mdroutinglist")) {
                        //this.domain.dispatchEvent('ROUTING_CHANGED_AND_GRID_UPDATED');
                        this.domain.dispatchEvent('ROUTING_REFRESH');
                     } else {
                         this.navigateToListTab();
                         this.domain.dispatchEvent('ROUTING_REFRESH');
                    }
                }
            });
    }

    reactivateRoutingInit() {
        //this.continueModelGen = this.reactivateRouting;
        this.warningMessage = this.vari[0].REACTIVATE_ROUTING;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                if (this.domain.selectedRouting.grouteCodePk > 0) {
                    this.lockRecord(this.domain.selectedRouting.grouteCodePk, this.domain);
                }
                this.reactivateRouting();
            } 
        });
    }

    reactivateRouting() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "routeCode":    this.domain.selectedRouting,
        };
        //marker
        this.angularDataService.reactivateRouting( params ).pipe(map(response => response.body ))
            .subscribe( data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#generalRoutingWarningModal');
                    //angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    this.removeFromGrid();
                }
                if (this.domain.selectedRouting.grouteCodePk > 0) {
                    this.lockRecord(this.domain.selectedRouting.grouteCodePk, this.domain);
                }
            });
    }

    removeFromGrid() {
        let index = this.domain.routingList.indexOf(this.domain.selectedRouting);
        if (index != -1) {
            this.domain.routingList.splice(index, 1);
        }
        if (this.domain.gridDataResults.length > 0) {
            this.domain.gridDataResults.splice(this.domain.selectedRoutingIndex, 1);
            if (this.domain.selectedRoutingIndex > 0) {
                this.domain.selectedRoutingIndex--;
            } else {
                this.domain.routingData = {};
                this.domain.routingData.routeCode = {};
            }
            this.domain.selectedRouting = this.domain.gridDataResults[this.domain.selectedRoutingIndex];

        }
        
        if (this.uiRouter.globals && this.uiRouter.globals.current && this.uiRouter.globals.current.name?.includes("app.masterdata.mdrouting.mdroutinglist")) {
           // Already on list tab, event dispatched above
           this.domain.dispatchEvent('ROUTING_CHANGED_AND_GRID_UPDATED');
        } else {
        this.navigateToListTab();
        }
    }

    cancelRouting() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;
        this.domain.selectedRouting = this.domain.gridDataResults[this.domain.selectedRoutingIndex];
        this.getRouteCodeData(this.domain.selectedRouting);
        hideModal("#copyRouteCodeModal");
        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.unlockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
        }
    }

    openAuditHistory() {
        this.historyRouteCodeGridData = [];
        this.historyRouteCodeGridContainer = GRID_CONTAINERS_GENERIC_NAMES.HISTORY_ROUTE_CODE_GRID_CONTAINER;
        this.historyRouteCodeGenericName = GRID_CONTAINERS_GENERIC_NAMES.HISTORY_ROUTE_CODE_GENERIC_NAME;
        if (!this.historyRouteCodeGridConfig) {
            this.historyRouteCodeGridConfig = this.getHistoryRouteCodeGridConfig(this);
        }

        this.historyOpStepsGridData = [];
        this.historyOpStepsGridContainer = GRID_CONTAINERS_GENERIC_NAMES.HISTORY_OP_STEPS_GRID_CONTAINER;
        this.historyOpStepsGenericName = GRID_CONTAINERS_GENERIC_NAMES.HISTORY_OP_STEPS_GENERIC_NAME;
        if (!this.historyOpStepsGridConfig) {
            this.historyOpStepsGridConfig = this.getHistoryOpStepsGridConfig(this);
        }

        const routeData = this.domain.selectedRouting;
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "routingNumber":     routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "mrpRouteRev":       routeData.mrpRouteRev
        };
        this.angularDataService.getRoutingAuditList(params).pipe(map(response => response.body ))
            .subscribe(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#generalRoutingWarningModal');
                } else {
                    this.selectFirstRouteHistory = true;
                    let historyGrid = this.historyRouteCodeGridComponent.getGridInstance();
                    if (historyGrid) {
                        historyGrid.deselectAll();
                    }
                    this.historyRouteCodeGridData = data.routeCodeList;
                    showModal("#auditModal");
                }
            });
    }

    getHistoryRouteCodeGridConfig (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.historyRouteCodeGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getHistoryRouteCodeColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 || this.selectFirstRouteHistory) {
                this.selectFirstRouteHistory = false;
                e.component.selectRowsByIndexes( [0] );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                this.getRouteCodeAuditData(e.selectedRowsData[0]);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = this.historyGridRouteHelper.initGridStateStoring();
        gridConfig.toolbar =  this.historyGridRouteHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getHistoryOpStepsGridConfig (self) {
        let gridConfig = GridComponent.getGridDefaultConfig(this.historyOpStepsGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.getHistoryOpStepsColumns( this.vari[0] );
        gridConfig.columnMinWidth = 100;
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 ) {
                e.component.selectRowsByIndexes( [0] );
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        gridConfig.stateStoring = this.historyGridOpStepHelper.initGridStateStoring();
        gridConfig.toolbar = this.historyGridOpStepHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getRouteCodeAuditData(routeData) {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "routeRev":          routeData.routeRev,
            "alternate":         routeData.alternate,
            "rStatus":           routeData.rstatus,
            "routingSequenceId": routeData.routingSequenceId,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "routeNumber":       routeData.routeNumber,
            "mrpRouteRev":       routeData.mrpRouteRev
        };
        //marker 612
        this.angularDataService.getRoutingData(params).pipe(map(response => response.body ))
            .subscribe(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#generalRoutingWarningModal');
                    //angular.element('#generalRoutingWarningModal').modal('show');
                } else {
                    this.historyOpStepsGridData = data.operationSteps;
                }
            });
    }

    getHistoryRouteCodeColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn>  = [
            {
                "alignment": 'center',
                "dataField": 'routeCode',
                "caption":   lang["ROUTE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeDesc',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang["ROUTING_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang["ROUTING_RELEASED"]
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang["MRP_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang["ROUTING_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang["ALTERNATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang["HOST_ORG"]
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang["ROUTE_SEQ_ID"]
            },
            {
                "alignment": 'center',
                "dataField": 'origRouteCode',
                "caption":   lang["ORIGINAL_ROUTE_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'supersedePrev',
                "caption":   lang["SUPERSEDE_PREVIOUS_REVISIONS"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncnumber',
                "caption":   lang["NC_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncsn',
                "caption":   lang["NCSN"]
            },
            {
                "alignment": 'center',
                "dataField": 'ncLetter',
                "caption":   lang["NC_LETTER"]
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang["LINE_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang["DATE_REVISED"]
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang["BUSINESS_UNIT"]
            },
        ];
        return columns;
    }

    getHistoryOpStepsColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn>  = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang["STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang["STEP_ORDER_DESCRIPTION"]
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang["SUB_STEP_ORDER"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang["OPERATION_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'launchExternalType',
                "caption":   lang["OPERATION_METHOD"]
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang["INSPECTION"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang["MANUFACTURING"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang["OSP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang["DEPARTMENT_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang["WORK_CENTER"]
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang["REWORK_STEP"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang["REWORK_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang["OPERATION_HOURS"]
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang["ALTERNATE_OPERATION"]
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang["PRIORITY_OVERRIDE_TYPE"]
            },
            {
                "alignment":    'center',
                "dataField":    'opcodeRevision',
                "caption":      lang["OPERATION_CODE_REVISION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'fromHost',
                "caption":            lang["FROM_HOST"],
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.fromHost == 'T' || data.fromHost == true) ? true : false;
                    return cellvalue;
                },
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostMrpType',
                "caption":      lang["HOST_MRP_TYPE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostOrganization',
                "caption":      lang["HOST_ORG"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'hostLastImportDate',
                "dataType":     'date',
                "caption":      lang["HOST_IMPORT_DATE"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'routeNumber',
                "caption":      lang["ROUTING_NUMBER"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'routingSequenceId',
                "caption":   lang["ROUTE_SEQ_ID"]
            },
        ];
        return columns;
    }
}

