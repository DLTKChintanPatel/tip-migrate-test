// LINT_TAG C640CB21153C86815C41F0E127C3D88FE5AEBDAC96C905F7206FBD1864F9ECA8
'use strict';
import $log from 'hlog';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import lodash from "lodash";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { TipSharedService } from "../../../../sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../../../utils/dateUtils";
import { hideModal, showModal } from "../../../../utils/htmlComponentUtils";
import { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { MdRoutingDomain } from "../mdRouting.domain";
import { MassUpdateWorkOrderComponent } from "../mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder.component";
import { MdRoutingRouteService } from "./mdRoutingRoute.service";
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MdRoutingCommonController } from '../mdRoutingCommon.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { AgentsInfoRequestDTO } from "../../../../common/dataservice/dto/agentsInfoRequestDTO.model";

@Component({
    selector: 'md-routing-route',
    templateUrl: './mdRoutingRoute.html',
})
export class MdRoutingRouteComponent extends MdRoutingCommonController implements OnInit, OnDestroy{
    domain: MdRoutingDomain;
    mdRoutingRouteService: MdRoutingRouteService;
    angularDataService: AngularDataService;
    routeCode: any;
    historyRecord: any;
    focusId: string;
    oldRouteCode: any;
    @ViewChild(MassUpdateWorkOrderComponent) massUpdateWorkOrderComponent: MassUpdateWorkOrderComponent;
    isBUOracleERPIntegrated: boolean;
    messageDialogBoxService: MessageDialogBoxService;
    hostOrganizationList: any[];

    constructor(mdRoutingRouteService : MdRoutingRouteService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, public notificationService: NotificationService){
        super("mdRoutingRoute", angularDataService, uiRouter, mdRoutingDomain,  tipSharedService);
        this.domain = mdRoutingDomain;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingRouteService = mdRoutingRouteService;
        this.vari = this.angularDataService.returnLanguage();
        this.getBUIntegratedInterfaceInfo("ORACLE").then(data => {
            this.isBUOracleERPIntegrated = data;
        });
        if ( this.domain.routingData ) {
            this.routeCode = lodash.cloneDeep(this.domain.routingData.routeCode);
            if (this.routeCode) {
                this.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(this.routeCode.dateModified);
            }
        } else {
            this.routeCode = {};
        }

        this.historyRecord = {};
        this.hostOrganizationList = [];

        // TFS-2093935-JMW-0005.11: Check if Host Managed is set when component loads
        // This handles the case when user clicks "Yes" and navigation brings them here
        if (this.routeCode && this.routeCode.hostManaged === 'T') {
            // Populate MRP Type from Business Unit's Primary Interface Profile
            this.getBUIntegratedInterfaceInfoFromDBPromise().subscribe(data => {
                if (!data.message && data.interfaceProfileToBuDTO && data.interfaceProfileToBuDTO.length > 0) {
                    // Store in userData for future use
                    this.userData.interfaceProfileListForCurrentBU = lodash.cloneDeep(data.interfaceProfileToBuDTO);
                    // Use the first (primary) interface profile
                    this.routeCode.hostMrpType = this.userData.interfaceProfileListForCurrentBU[0].mrpType;
                    // TFS-2093935-JMW-0005.13 & 0005.14: Load organizations based on MRP Type
                    if (this.routeCode.hostMrpType) {
                        this.loadOrganizationsByMrpType(this.routeCode.hostMrpType);
                    }
                } else {
                    this.routeCode.hostMrpType = '';
                }
            });
        }

        if ( !this.vari ) {
            this.initLanguage();
        }

        // TFS-2093935-JMW-0005.12: Load Host Organization dropdown list
        this.loadHostOrganizationList();

        var self = this;
        if (self.domain.routingData) {
            self.domain.isRouteReadOnly =  self.domain.routingData.routeCode &&
                                            self.domain.routingData.routeCode.planNumber &&
                                            self.domain.routingData.routeCode.planNumber > 0;
        } else {
            self.domain.isRouteReadOnly = true;
        }

        if (self.domain.accessType == "V" || (self.domain.routingData && self.domain.routingData.routeCode && self.domain.routingData.routeCode.businessUnit != self.userData.businessUnit)) {
            self.domain.screenIsViewOnly = true;
        } else {
            self.domain.screenIsViewOnly = false;
        }

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            self.domain.isRouteReadOnly = self.domain.routingData.routeCode &&
            self.domain.routingData.routeCode.planNumber &&
            self.domain.routingData.routeCode.planNumber > 0;
            if (self.domain.accessType == "V" || (self.domain.routingData && self.domain.routingData.routeCode && self.domain.routingData.routeCode.businessUnit != self.userData.businessUnit)) {
                self.domain.screenIsViewOnly = true;
            } else {
                self.domain.screenIsViewOnly = false;
            }
            self.routeCode = lodash.cloneDeep(self.domain.routingData.routeCode);
            self.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(self.routeCode.dateModified);
            self.lockStatusCheck(self.domain.routingData.routeCode.grouteCodePk, self.notificationService, self.domain);

            // TFS-2093935-JMW-0005.13 & 0005.14: Load organizations for existing routing if Host Managed
            if (self.routeCode.hostManaged === 'T' && self.routeCode.hostMrpType) {
                self.loadOrganizationsByMrpType(self.routeCode.hostMrpType);
            }
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.routeCode = lodash.cloneDeep(self.domain.routingData.routeCode);
            self.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(self.routeCode.dateModified);

            // TFS-2093935-JMW-0005.11: Populate MRP Type ONLY when Host Managed is 'T' (checked)
            // When Host Managed is 'F' (unchecked), MRP Type should remain blank
            if (self.routeCode.hostManaged === 'T') {
                // Check if MRP Type is already populated (to avoid duplicate API calls from constructor)
                if (self.routeCode.hostMrpType) {
                    return;
                }

                // Fetch interface profile data if not already loaded
                self.getBUIntegratedInterfaceInfoFromDBPromise().subscribe(data => {
                    if (!data.message && data.interfaceProfileToBuDTO && data.interfaceProfileToBuDTO.length > 0) {
                        // Store in userData for future use
                        self.userData.interfaceProfileListForCurrentBU = lodash.cloneDeep(data.interfaceProfileToBuDTO);
                        // Use the first (primary) interface profile
                        self.routeCode.hostMrpType = self.userData.interfaceProfileListForCurrentBU[0].mrpType;
                        // TFS-2093935-JMW-0005.13 & 0005.14: Load organizations based on MRP Type
                        if (self.routeCode.hostMrpType) {
                            self.loadOrganizationsByMrpType(self.routeCode.hostMrpType);
                        }
                    } else {
                        // No interface profile found - set to blank
                        self.routeCode.hostMrpType = '';
                    }
                });
            } else {
                // TFS-2093935-JMW-0005.11: When Host Managed is 'F', MRP Type should be blank
                self.routeCode.hostMrpType = '';
            }
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_SAVE', () => {
            self.validateRecord();
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.domain.screenIsViewOnly = true;
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });

        this.appyMenuAccess();
        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.lockStatusCheck(this.domain.routingData.routeCode.grouteCodePk, this.notificationService, this.domain);
        }
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    appyMenuAccess() {
        // if ( this.userData.menuAccessMap.MDfrmRouting953.accessType == "V" || !this.userData.menuAccessMap.MDfrmRouting953.accessType ) {
        //     this.domain.screenIsViewOnly = true;
        //     // this.domain.deleteDisable = true;
        //     if ( !this.userData.menuAccessMap.MDfrmRouting953 ) {
        //         this.warningMessage = this.vari[0].NOT_AUTHORIZED_ROUTING;
        //         this.$state.go( 'error', { "data": this.warningMessage } );
        //     } else if ( this.userData.menuAccessMap.MDfrmRouting953.accessType == "V" ) {
        //         // this.domain.createNewDisable = true;
        //     }
        // }
    }

    startedEditing () {
        this.domain.recordEdited = true;
        this.domain.isNew = false;

        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.lockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
        }
    }

    onHostManagedChange(event?: any) {
        // TFS-2093935-JMW-0005.11 & 0005.12: When Host Managed checkbox is changed,
        // populate/clear MRP Type and Host Organization accordingly

        // Use setTimeout to ensure the model has been updated by tipTrueFalseValue directive
        setTimeout(() => {
            const isChecked = event?.target?.checked;

            if (isChecked) {
                // Host Managed is CHECKED - populate MRP Type and load organizations
                // TFS-2093935-JMW-0005.11: Populate MRP Type from Business Unit's Primary Interface Profile
                if (this.userData.interfaceProfileListForCurrentBU &&
                    this.userData.interfaceProfileListForCurrentBU.length > 0) {
                    // Use the first (primary) interface profile
                    this.routeCode.hostMrpType = this.userData.interfaceProfileListForCurrentBU[0].mrpType;
                    // TFS-2093935-JMW-0005.13 & 0005.14: Load organizations based on MRP Type
                    this.loadOrganizationsByMrpType(this.routeCode.hostMrpType);
                } else {
                    // If not loaded, fetch it from the database
                    this.getBUIntegratedInterfaceInfoFromDBPromise().subscribe(data => {
                        if (!data.message && data.interfaceProfileToBuDTO && data.interfaceProfileToBuDTO.length > 0) {
                            // Store in userData for future use
                            this.userData.interfaceProfileListForCurrentBU = lodash.cloneDeep(data.interfaceProfileToBuDTO);
                            // Use the first (primary) interface profile
                            this.routeCode.hostMrpType = this.userData.interfaceProfileListForCurrentBU[0].mrpType;
                            // TFS-2093935-JMW-0005.13 & 0005.14: Load organizations based on MRP Type
                            this.loadOrganizationsByMrpType(this.routeCode.hostMrpType);
                        } else {
                            // No interface profile found - set to blank
                            this.routeCode.hostMrpType = '';
                            this.hostOrganizationList = [];
                        }
                    });
                }
            } else {
                // Host Managed is UNCHECKED - clear MRP Type, Host Organization and organizations list
                // TFS-2093935-JMW-0005.11: Clear MRP Type when Host Managed is unchecked
                this.routeCode.hostMrpType = '';
                // TFS-2093935-JMW-0005.12: Clear Host Organization when Host Managed is unchecked
                this.routeCode.hostOrganization = '';
                // TFS-2093935-JMW-0005.13 & 0005.14: Clear organizations list
                this.hostOrganizationList = [];
            }

            // Mark record as edited
            this.startedEditing();
        }, 0);
    }

    loadHostOrganizationList() {
        // TFS-2093935-JMW-0005.13 & 0005.14: Load Host Organization dropdown based on MRP Type
        // This method initializes empty list. Actual population happens when hostMrpType is set
        this.hostOrganizationList = [];
    }

    loadOrganizationsByMrpType(mrpType: string) {
        // TFS-2093935-JMW-0005.13 & 0005.14: Load organizations based on MRP Type
        $log.info('loadOrganizationsByMrpType called with mrpType:', mrpType);
        this.hostOrganizationList = [];

        if (!mrpType || (mrpType !== 'ORACLE' && mrpType !== 'DELTEK')) {
            // For non-ORACLE and non-DELTEK MRP types, list remains empty
            $log.warn('MRP Type is not ORACLE or DELTEK, returning empty list. mrpType:', mrpType);
            return;
        }

        // Use getAgentsInfo endpoint to fetch agent configuration with parsed interfaceOptions
        const params: AgentsInfoRequestDTO = {
            businessUnit: this.userData.businessUnit,
            serviceType: mrpType
        };
        $log.info('Calling getAgentsInfo with params:', params);

        this.angularDataService.getAgentsInfo(params).pipe(
            map(response => response.body)
        ).subscribe(data => {
            $log.info('getAgentsInfo response:', data);

            if (!data.message && data.agentInfoList && data.agentInfoList.length > 0) {
                $log.info('agentInfoList:', data.agentInfoList);

                // Find the inbound agent (TOQA) which contains organization configuration
                const agent = data.agentInfoList.find(agent => agent.interfaceType && agent.interfaceType.includes('TOQA'));
                $log.info('Found TOQA agent:', agent);

                if (agent && agent.interfaceOptions) {
                    // interfaceOptions is already parsed as an object, no need to JSON.parse
                    const interfaceOptions = agent.interfaceOptions;
                    $log.info('interfaceOptions:', interfaceOptions);
                    $log.info('interfaceOptions keys:', Object.keys(interfaceOptions));

                    if (mrpType === 'ORACLE') {
                        // TFS-2093935-JMW-0005.13: Oracle EBS Organization Code
                        // Oracle stores organizations as semicolon-separated string in OrganizationID field
                        // The key is literally 'TOracleToQAOptions.Data' (with dot in the key name)
                        const dataOptions = interfaceOptions['TOracleToQAOptions.Data'];
                        $log.info('dataOptions:', dataOptions);

                        if (dataOptions && dataOptions.OrganizationID) {
                            const organizationIdString = dataOptions.OrganizationID;
                            $log.info('OrganizationID string:', organizationIdString);
                            // Split by semicolon and filter out empty strings
                            const orgCodes = organizationIdString.split(';')
                                .map(org => org.trim())
                                .filter(org => org.length > 0);

                            // Map to dropdown format
                            this.hostOrganizationList = orgCodes.map(org => ({ "name": org }));
                            $log.info('Populated hostOrganizationList:', this.hostOrganizationList);
                        } else {
                            $log.warn('OrganizationID not found in TOracleToQAOptions.Data or data is null');
                            $log.warn('Please configure the Oracle TOQA agent with OrganizationID data in System > Interface Agent Setup.');
                        }
                    } else if (mrpType === 'DELTEK') {
                        // TFS-2093935-JMW-0005.14: Deltek Organization ID
                        // Deltek stores organizations as array of objects
                        // The key is literally 'TDeltekToQAOptions.Data' (with dot in the key name)
                        const dataOptions = interfaceOptions['TDeltekToQAOptions.Data'];
                        $log.info('dataOptions:', dataOptions);

                        if (dataOptions && dataOptions.Organizations) {
                            const organizations = dataOptions.Organizations;
                            $log.info('Organizations array:', organizations);

                            // Filter active organizations (RSTATUS != 'I') with non-empty FilterField
                            // and map to dropdown format
                            this.hostOrganizationList = organizations
                                .filter(org => org.RSTATUS !== 'I' && org.FilterField && org.FilterField.trim())
                                .map(org => ({ "name": org.FilterField.trim() }));
                            $log.info('Populated hostOrganizationList:', this.hostOrganizationList);
                        } else {
                            $log.warn('Organizations not found in TDeltekToQAOptions.Data or data is null. The interfaceOptions for TDeltekToQAOptions.Data must be configured in the Interface Agent setup.');
                            $log.warn('Please configure the Deltek TOQA agent with organization data in System > Interface Agent Setup.');
                        }
                    }
                } else {
                    $log.warn('No TOQA agent found or interfaceOptions missing');
                }
            } else {
                $log.warn('No agentInfoList found in response or error message:', data.message);
            }
        });
    }

    onHostOrganizationChange() {
        // TFS-2093935-JMW-0005.12: Mark record as edited when Host Organization changes
        this.startedEditing();
    }

    validateRecord () {
        // TFS-2093935-JMW-0005.18: Validate and navigate to Operation Step Relation tab
        // Do NOT save to database - Apply function on OpStep tab will save header first

        // TFS-2093935-JMW-0005.19: If already on Operation Step Relation tab, skip validation
        // The OpStep tab's ROUTING_SAVE listener will handle the operation steps check and show PREVENT-UM-0001 warning
        const currentState = this.tipSharedService.stateInfoService.getCurrentState();
        if (currentState === 'app.masterdata.mdrouting.mdroutingopstep') {
            $log.info('TFS-2093935-JMW-0005.19: Already on OpStep tab, skipping validateRecord() to let OpStep listener handle save');
            return; // Let OpStep tab's ROUTING_SAVE listener handle the save and validation
        }

        // Validate Route Code
        if ( !this.routeCode.routeCode ) {
            this.warningMessage = this.vari[0].BLANK_ROUTE_CODE;
            this.focusId = "routeCode";
            showModal("#generalRoutingRouteWarningModal");
            return;
        }
        // Validate Route Number
        if ( !this.routeCode.routeNumber ) {
            this.warningMessage = this.vari[0].BLANK_ROUTE_NUMBER;
            this.focusId = "routeNumber";
            showModal("#generalRoutingRouteWarningModal");
            return;
        }

        // TFS-2093935-JMW-0005.15: PREVENT-UM-0005
        // If Host Managed is checked, Host Organization is required
        if (this.routeCode.hostManaged === 'T' && (!this.routeCode.hostOrganization || !this.routeCode.hostOrganization.trim())) {
            this.warningMessage = this.vari[0].PREVENT_UM_0005;
            this.focusId = "hostOrganizationDropdown";
            showModal("#generalRoutingRouteWarningModal");
            return;
        }

        // TFS-2093935-JMW-0005.16: PREVENT-UM-0006
        // If Host Managed is checked, Routing Revision (MRP Revision) is required
        if (this.routeCode.hostManaged === 'T' && (!this.routeCode.routingRevision || !this.routeCode.routingRevision.trim())) {
            this.warningMessage = this.vari[0].PREVENT_UM_0006;
            this.focusId = "mdRoutingRoute5";
            showModal("#generalRoutingRouteWarningModal");
            return;
        }

        // Validation passed - update domain with current form values
        // Keep changes in memory for Apply function to save later
        this.domain.routingData.routeCode = lodash.cloneDeep(this.routeCode);

        // TFS-2093935-JMW-0005.18: Keep Save button enabled after navigation
        // Set flag to allow navigation even with unsaved changes
        // Enable Apply/Cancel buttons on OpStep tab since header has unsaved changes
        this.domain['allowNavigationWithUnsavedChanges'] = true;
        this.domain.applyOrCancelShow = true;

        // TFS-2093935-JMW-0005.24: Mark header as modified for correct save behavior
        // This ensures when Apply is clicked, only header is saved if operation steps weren't modified
        this.domain['headerModified'] = true;

        // Navigate to Operation Step Relation tab
        $log.info('TFS-2093935-JMW-0005.24: Routing header validated and marked as modified. Navigating to Operation Step Relation tab.');
        this.tipSharedService.uiRouter.stateService.go('app.masterdata.mdrouting.mdroutingopstep');
    }

    doFocus () {
        if ( this.focusId ) {
            $( '#' + this.focusId ).focus();
            this.focusId = "";
        }
    }

    genRouteWarnOK() {
        hideModal("#generalRoutingRouteWarningModal");
        this.doFocus();
    }

    routeWarnNo() {
        hideModal("#duplicateRoutingRouteWarningModal");
        this.doFocus();
    }

    saveRecord () {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "isNew":          this.domain.newRecord,
            "routeCode":      this.routeCode,
            "operationSteps": this.domain.routingData.operationSteps,
        };
        this.oldRouteCode = lodash.cloneDeep(this.domain.routingData.routeCode); // for mass update
        let routingPrevSn = this.routeCode.grouteCodePk;
        this.angularDataService.saveUpdateRouting( params ).pipe(map(response => response.body ))
            .subscribe( data => {
                $log.info( 'routingList: ', data );
                if ( data.message ) {
                    if ( data.message == "DUPLICATE_ROUTING" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_ROUTING;
                        this.focusId = "routeCode";
                        showModal("#generalRoutingRouteWarningModal");
                    } else if ( data.message == "ROUTING_HISTORY_EXISTS" ) {
                        this.warningMessage = this.vari[0].ROUTING_HISTORY_EXISTS;
                        this.historyRecord = data.routeCode;
                        this.focusId = "routeCode";
                        showModal("#duplicateRoutingRouteWarningModal");
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal("#generalRoutingRouteWarningModal");
                    }
                } else {
                    this.domain.routingData = data;
                    this.routeCode = data.routeCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                    this.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(this.routeCode.dateModified);
                    this.openMassUpdate();
                    this.resetRecordSubscription(routingPrevSn, this.domain.routingData.routeCode.grouteCodePk, this.notificationService, this.domain);
                }
            } );
    }

    usehistory () {
        this.historyRecord.whoModified = this.userData.loginId;

        let params = {
            "businessUnit": this.userData.businessUnit,
            "routeCode":    this.historyRecord,
        };
        this.angularDataService.reactivateRouting( params ).pipe(map(response => response.body ))
            .subscribe( data => {
                $log.info( 'routingList: ', data );
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal("#generalRoutingRouteWarningModal");
                } else {
                    this.domain.routingData = data;
                    this.routeCode = data.routeCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                }
            } );
    }

    openMassUpdate() {
        this.massUpdateWorkOrderComponent.openMassUpdateWorkOrder(this.oldRouteCode, this.domain.routingData.routeCode?.routeRev, true);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                  // TFS-2093935-JMW-0005.18: Allow navigation with unsaved changes when Save button clicked
                if (this.domain['allowNavigationWithUnsavedChanges']) {
                    this.domain['allowNavigationWithUnsavedChanges'] = false;
                    $log.info('TFS-2093935-JMW-0005.18: Navigation allowed via Save button with unsaved changes');
                    // Continue with navigation - don't block
                } else if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    // Allow navigation to Operation Step Relation tab even with unsaved changes
                    // User needs to add operation steps before they can save
                    if (transitionInfo.goingToState === 'app.masterdata.mdrouting.mdroutingopstep') {
                        $log.info('Allowing navigation to Operation Step Relation tab with unsaved routing header changes');
                        // Continue with navigation - don't block
                    } else {
                        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                        return false;
                    }
                }
                if(transitionInfo.goingToState != transitionInfo.leavingState && this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
                    this.unsubscribeRecord(this.domain.routingData.routeCode.grouteCodePk,this.notificationService , this.domain);
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
                    if (this.domain.lockedSn > 0) {
                        this.unlockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
                    }
                    this.unsubscribeRecord(this.domain.routingData.routeCode.grouteCodePk,this.notificationService , this.domain);
                }
                break;
        }
        return true;
    }
}


