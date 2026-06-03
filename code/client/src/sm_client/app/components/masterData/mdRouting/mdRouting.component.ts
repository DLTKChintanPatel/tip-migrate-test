import { RouterModule } from '@angular/router';
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import BaseComponentController from '../../baseComponent.controller';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { MdRoutingService } from './mdRouting.service';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { MdRoutingDomain } from './mdRouting.domain';
import { TipSharedService } from '../../../sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../messageDialogBox/messageDialogBox.service';
import { map } from 'rxjs/operators';
import { hideModal, showModal } from '../../../utils/htmlComponentUtils';
import { isNullOrEmptyString } from 'src/sm_client/app/utils/objectUtils';
import { pwAdminRequestDTO } from 'src/sm_client/app/common/dataservice/dto/pwAdminRequestDTO.model';
import { ModuleSetupRequestDTO } from '../../../common/dataservice/dto/moduleSetupRequestDTO.model';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { MdRoutingCommonController } from './mdRoutingCommon.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipNavigationBarComponent } from '../../tipBasicComponents/tip-nav-bar/tip-nav-bar.component';

@Component({
    selector: 'md-routing',
    templateUrl: './mdRouting.html',
    standalone: true,
    imports: [
        CommonModule,
        RouterModule,
        GridComponent,
        FormsModule,
        CapitalizeDirective,
        TipNavigationBarComponent
    ]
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
    isBUOracleERPIntegratedValue: boolean = false;
    newRouteCode: any;
    newRouteCodeNumber: any;
    copyRoute: any;
    newRouteCodeDesc: any;
    routingRevision: string;
    showRoutingRevisionRedBorder: boolean = false;
    focusId: string;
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

    constructor(mdRoutingService : MdRoutingService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, navigationService: NavigationService, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router, private activatedRoute: ActivatedRoute){
        super("mdRouting", angularDataService, navigationService, mdRoutingDomain,  tipSharedService, router);

        this.domain = mdRoutingDomain;
        this.angularDataService = angularDataService;
        // this.$stateParams = $stateParams;
        this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingService = mdRoutingService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.selectFirstRouteHistory = false;
        this.tipSharedService = tipSharedService;

        if(!this.domain.routingData){
            this.domain.routingData = {};
            this.domain.routingData.routeCode = {};
        }

        if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("/app/masterdata/mdrouting")){
            this.getSfeSetup();
            this.getMdSetup();
        }

        this.isBUOracleERPIntegrated = this.getBUIntegratedInterfaceInfo("ORACLE");
        this.isBUOracleERPIntegrated.then(value => {
            this.isBUOracleERPIntegratedValue = value;
        });

        //var self = this;
        let stateParams = this.tipSharedService.navigationService.getCurrentParams();
        this.getAccessTypeForCurrentModule(stateParams);
        this.validateUnAuthorizedAccessByAccessType(this.domain.accessType, "NOT_AUTHORIZED_ROUTING");

        if ( this.domain.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        }

        if (!this.tipSharedService.stateInfoService.stateInfo.previousState.includes("/app/masterdata/mdrouting")) {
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

    // MIGRATION: StateParams replaced with any type for Angular Router compatibility
    getAccessTypeForCurrentModule(stateParams: any) {
        this.domain.screenIsViewOnly = false;
       // let stateParams = this.activatedRoute.snapshot.params;
        this.domain.accessType = this.userData.menuAccessMap.MDfrmRouting953 ? this.userData.menuAccessMap.MDfrmRouting953.accessType : 'V';

        if (stateParams && stateParams.accessType) {
            this.domain.accessType = stateParams.accessType;
        }
    }

   navigationClicked(data): void {
        this.selectGridRow(data)
    }

    selectGridRow(data): void {
        if (data.index > -1) {
            // REL20: the navigation bar is now also shown on the List tab. When navigating there,
            // drive the list grid so the highlighted/selected row moves with navigation. The grid's
            // selection handler (listGridSelect) loads the record, so we don't call setRecord here.
            // On the detail tabs there is no list grid, so load the record directly.
            if (this.tipSharedService.stateInfoService.getCurrentState().includes('mdroutinglist')) {
                this.domain.dispatchEvent('ROUTING_LIST_NAVIGATE');
            } else {
                this.setRecord(this.domain.getListGridHeaderPageResults()[data.index]);
            }
        }
    }

    isHidden() {
        if (this.tipSharedService.stateInfoService.getCurrentState() == '/app/masterdata/mdrouting/mdroutingquery') {
            return true;
        } else {
            return false;
        }
    }

    // TFS-2093935-JMW-0003.01: Check if current tab is Query tab
    isQueryTab() {
        return this.tipSharedService.stateInfoService.getCurrentState() === '/app/masterdata/mdrouting/mdroutingquery';
    }

    setRecord(routingRecord: any, navigateToRecord = false): void {
        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.unsubscribeRecord(this.domain.routingData.routeCode.grouteCodePk, this.notificationService, this.domain);
        }
        this.domain.recordEdited = false;
        this.getRouteCodeData(routingRecord, navigateToRecord);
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
                "routingRevision":       routeData.routingRevision,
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
                        if (this.domain.accessType == "V" || (this.domain.routingData && this.domain.routingData.routeCode && this.domain.routingData.routeCode.businessUnit != this.userData.businessUnit)) {
                            this.domain.screenIsViewOnly = true;
                        } else {
                            this.domain.screenIsViewOnly = false;
                        }
                        this.domain.isRouteReadOnly = !!this.domain.routingData?.routeCode?.planNumber;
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

    getMdSetup() {
        let params: ModuleSetupRequestDTO = {
            "securityGroup": this.userData.securityGroups[0],
            "businessUnit":  this.userData.businessUnit,
            "moduleType":    'MD'
        };
        return this.angularDataService.getModuleSetupDataForMD(params).pipe(map(response => response.body))
            .subscribe(data => {
                if (data && !isNullOrEmptyString(data.message)) {
                    // Handle any error messages if needed
                } else if (data && data.mdPwadmin) {
                    this.domain.mdSetup = data.mdPwadmin;
                }
            });
    }

    navigateToListTab() {
        this.navigate(['/app/masterdata/mdrouting/mdroutinglist'], {});
    }

    navigateToRouteTab() {
        this.navigate(['/app/masterdata/mdrouting/mdroutingroute'], {});
    }

    allowPrev() {
       return !this.domain.recordEdited
    }

    allowNext() {
        return !this.domain.recordEdited
    }

    //Hide navigation on list tab
    isNavigationHidden(): boolean {
        const currentState = this.tipSharedService.stateInfoService.getCurrentState();
        // Hide navigation on list, query, and initial routing state
        if (currentState === '/app/masterdata/mdrouting/mdroutinglist' ||
            currentState === '/app/masterdata/mdrouting/mdroutingquery' ||
            currentState === '/app/masterdata/mdrouting') {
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
            warningMessage = this.lang().PLEASE_ENTER_NEW_ROUTE_CODE_BEFORE;
        } else if (!this.newRouteCodeNumber) {
            warningMessage = this.lang().PLEASE_ENTER_NEW_ROUTE_NUMBER_BEFORE;
        } else if (this.showRoutingRevisionRedBorder && (!this.routingRevision || !this.routingRevision.trim())) {
            // TFS-2093935-JMW-0012.03: If old routing has hostOrganization, require new routingRevision
            warningMessage = this.lang().ROUTING_REVISION_REQUIRED;
            // TFS-2093935-JMW-0012.04: Set focus to return to routingRevision field
            this.focusId = "mdRouting17";
        }
        if (warningMessage) {
            this.warningMessage = warningMessage;
            showModal("#generalRoutingWarningModal");
            return false;
        }
        return true;
    }

    // TFS-2093935-JMW-0012.04: Set focus to field after warning
    doFocus() {
        if (this.focusId) {
            $('#' + this.focusId).focus();
            this.focusId = "";
        }
    }

    // TFS-2093935-JMW-0012.04: Close warning modal and return focus
    genWarnOK() {
        hideModal("#generalRoutingWarningModal");
        this.doFocus();
    }

    copyRouting() {
        if (this.validateNewRouteCodeData()) {
            this.domain.newRecord = true;
            this.domain.recordEdited = true;
            this.copyRoute.auditTrailRevision = 1;
            this.copyRoute.whoModified = this.userData.loginId;
            this.copyRoute.routingSequenceId = 0;
            this.copyRoute.routeCode = this.newRouteCode;
            this.copyRoute.routeNumber = this.newRouteCodeNumber;
            this.copyRoute.routeDesc = this.newRouteCodeDesc;
            this.copyRoute.routingRevision = this.routingRevision;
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
        this.routingRevision = null;
        this.copyRoute = lodash.cloneDeep(this.domain.routingData.routeCode);
        this.copyRoute.planNumber = null;
        this.copyRoute.planRevision = null;

        // TFS-2093935-JMW-0012.01: If hostOrganization is NOT populated, do NOT show red border
        // TFS-2093935-JMW-0012.02: If hostOrganization IS populated, show red border
        const hostOrg = this.domain.routingData.routeCode.hostOrganization;
        this.showRoutingRevisionRedBorder = (hostOrg != null && hostOrg.trim() !== "");

        showModal("#copyRouteCodeModal");
       // angular.element('#copyRouteCodeModal').modal('show');
    }

    saveCopy () {
        let copyOperationSteps = lodash.cloneDeep(this.domain.routingData.operationSteps);
        if (copyOperationSteps != null && copyOperationSteps.length > 0) {
            // Check if new routing is Host Managed
            const isHostManaged = this.copyRoute.hostManaged === 'T';

            copyOperationSteps.forEach(item => {
                item.planNumber = null;
                item.planRevision = null;

                // TFS-2093935-JMW-0012.08: Set fromHost to match new routing's hostManaged status
                item.fromHost = isHostManaged ? 'T' : 'F';

                // TFS-2093935-JMW-0012.09: Set transtat='A' for host-managed routings (new records)
                item.transtat = isHostManaged ? 'A' : null;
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
                        this.warningMessage = this.lang().DUPLICATE_ROUTING;
                        showModal("#generalRoutingWarningModal");
                    } else if ( data.message == "ROUTING_HISTORY_EXISTS" ) {
                        this.warningMessage = this.lang().ROUTING_HISTORY_EXISTS;
                        showModal("#generalRoutingWarningModal");
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal("#generalRoutingWarningModal");
                    }
                } else {
                    this.domain.routingData = data;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                    // TFS-2093935-JMW-0012.05: Keep Apply button enabled after copy
                    this.domain.applyOrCancelShow = true;
                    hideModal("#copyRouteCodeModal");
                    const currentState = this.tipSharedService.stateInfoService.getCurrentState();
                    this.navigateWithReload('/app/masterdata/mdrouting/mdroutingopstep', {});
                }
            } );
    }

    createRouting() {
        this.domain.routingData = {};
        this.domain.newRecord = true;
        this.domain.recordEdited = true;
        this.domain.screenIsViewOnly = false;
        this.domain.isRouteReadOnly = false;
        this.domain.routingData.routeCode = {
            "auditTrailRevision":           1,
            "whoModified":        this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "workOrder":          "N/A",
            "supersedePrev":      "F",
            "routingSequenceId":  0,
            "routeType":          "S",
            "routeReleased":      "T",
            "routeNumber":        1,
            "planApprovalStatus": "APPROVED",
            "hostManaged":        "F"
        };

        // TFS-2093935-JMW-0005.01: Evaluate BU parameter for host routing enablement
        // If "Create Outbound Host Routing Records" parameter is NOT selected,
        // ignore AC Module Setup parameter and use existing functionality
        const createOutboundEnabled = this.userData.businessUnitObj?.createOutboundHostRoutingRecords === 'T';

        if (!createOutboundEnabled) {
            // BU parameter NOT enabled - use existing flow, hostManaged remains 'F'
            this.navigateToRouteTab();
            this.domain.dispatchEvent("ROUTING_CREATE");
            return;
        }

        // TFS-2093935-JMW-0005.02: BU parameter IS enabled - check AC Module Setup
        // If "Allow user to Manage Host Routings" parameter is NOT selected,
        // use existing functionality and do not prompt user
        const allowManageHostRouting = this.domain.mdSetup?.alwManageHostRouting === 'T';

        if (!allowManageHostRouting) {
            // AC Module Setup NOT enabled - use existing flow, hostManaged remains 'F'
            this.navigateToRouteTab();
            this.domain.dispatchEvent("ROUTING_CREATE");
            return;
        }

        // TFS-2093935-JMW-0005.03: Both parameters enabled - show prompt to user
        // Prompt: "Do you wish to make this routing a Host Managed Routing?"
        // with Yes, No, and Cancel buttons
        this.warningMessage = this.lang().HOST_MANAGED_ROUTING_PROMPT;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNOCANCEL).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                // TFS-2093935-JMW-0005.06: User selected Yes - enable host managed
                this.domain.routingData.routeCode.hostManaged = 'T';
                this.navigateToRouteTab();
                this.domain.dispatchEvent("ROUTING_CREATE");
            } else if (response == this.enums.MESSAGE_DIALOG_BOX.NO) {
                // TFS-2093935-JMW-0005.05: User selected No - continue as non-host routing
                // hostManaged remains 'F' (already set at line 386)
                this.navigateToRouteTab();
                this.domain.dispatchEvent("ROUTING_CREATE");
            } else if (response == this.enums.MESSAGE_DIALOG_BOX.CANCEL) {
                // TFS-2093935-JMW-0005.04: User selected Cancel - abort insert
                // Reset flags that were set by createRouting() to cancel the operation
                this.domain.recordEdited = false;
                this.domain.newRecord = false;
                // Do not dispatch ROUTING_CREATE - routing creation is aborted
            }
        });
    }

    requestSave() {
        if (this.domain.newRecord) {
            this.saveRouting();
        } else {
            this.warningMessage = this.lang().APPLY_SESSION_CHANGES;
           // this.continueModelGen = this.saveRouting;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.saveRouting();
                }
            });
        }
    }

    requestDelete() {
        this.warningMessage = this.lang().DELETE_ROUTING;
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
        const routeData = this.domain.routingData.routeCode;
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "auditTrailRevision":          routeData.auditTrailRevision,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "routingRevision":       routeData.routingRevision
        };
        this.angularDataService.deleteRoutingData(params).pipe(map(response => response.body ))
            .subscribe(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#generalRoutingWarningModal');
                } else {
                    this.onRecordDeleteOrReactivate();
                }
            });
    }

    reactivateRoutingInit() {
        //this.continueModelGen = this.reactivateRouting;
        this.warningMessage = this.lang().REACTIVATE_ROUTING;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.reactivateRouting();
            }
        });
    }

    reactivateRouting() {
        let params = {
            "businessUnit": this.userData.businessUnit,
            "routeCode":    this.domain.routingData?.routeCode,
        };
        //marker
        this.angularDataService.reactivateRouting( params ).pipe(map(response => response.body ))
            .subscribe( data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal('#generalRoutingWarningModal');
                } else {
                    this.onRecordDeleteOrReactivate();
                }
            });
    }

    onRecordDeleteOrReactivate() {
        this.domain.setDeletionPerformed(true, this.domain.routingData?.routeCode?.grouteCodePk);
        this.domain.routingData = {};
        this.domain.routingData.routeCode = {};
        this.navigateToListTab();
        this.domain.dispatchEvent('ROUTING_REFRESH');
    }

    cancelRouting() {
        this.domain.recordEdited = false;
        this.domain.newRecord = false;

        // Only reload data if routing exists in database (has valid PK)
        // Attempting to fetch non-existent routing returns {routeCode: null} which corrupts domain state
        if (this.domain.routingData?.routeCode?.grouteCodePk > 0) {
            // Existing routing - reload from database
            this.getRouteCodeData(this.domain.routingData.routeCode);
        } else {
            // No saved routing - restore from grid if available (matches mdWorkOrder pattern)
            const headerPageResults = this.domain.getListGridHeaderPageResults();
            const selectedIndex = this.domain.gridStateInfo?.selectedHeaderRowIndex;
            if (headerPageResults && selectedIndex >= 0 && headerPageResults[selectedIndex]) {
                // Restore previously selected routing from grid
                this.setRecord(headerPageResults[selectedIndex]);
            } else {
                // No valid routing in grid - clear with proper empty structure
                this.domain.routingData = {};
                this.domain.routingData.routeCode = {};
            }
        }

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

        const routeData = this.domain.routingData.routeCode;
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "routeCode":         routeData.routeCode,
            "alternate":         routeData.alternate,
            "routingSequenceId": routeData.routingSequenceId,
            "routingNumber":     routeData.routeNumber,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "routingRevision":       routeData.routingRevision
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
        gridConfig.columns = this.getHistoryRouteCodeColumns( this.lang() );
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
        gridConfig.columns = this.getHistoryOpStepsColumns( this.lang() );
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
            "auditTrailRevision":          routeData.auditTrailRevision,
            "alternate":         routeData.alternate,
            "rStatus":           routeData.rstatus,
            "routingSequenceId": routeData.routingSequenceId,
            "planNumber":        routeData.planNumber,
            "planRevision":      routeData.planRevision,
            "routeNumber":       routeData.routeNumber,
            "routingRevision":       routeData.routingRevision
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
                "dataField": 'auditTrailRevision',
                "caption":   lang["AUDIT_TRAIL_REVISION"]
            },
            {
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang["ROUTING_RELEASED"]
            },
            {
                "alignment": 'center',
                "dataField": 'routingRevision',
                "caption":   lang["ROUTING_REVISION"]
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
            }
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
            }
    ];
        return columns;
    }
}

