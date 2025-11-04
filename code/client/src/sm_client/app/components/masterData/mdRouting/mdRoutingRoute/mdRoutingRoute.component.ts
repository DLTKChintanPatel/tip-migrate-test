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

        if ( !this.vari ) {
            this.initLanguage();
        }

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
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.routeCode = lodash.cloneDeep(self.domain.routingData.routeCode);
            self.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(self.routeCode.dateModified);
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

    validateRecord () {
        // TFS-2093935-JMW-0005.18: Validate and navigate to Operation Step Relation tab
        // Do NOT save to database - Apply function on OpStep tab will save header first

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

        // Validation passed - update domain with current form values
        // Keep changes in memory for Apply function to save later
        this.domain.routingData.routeCode = lodash.cloneDeep(this.routeCode);

        // TFS-2093935-JMW-0005.18: Keep Save button enabled after navigation
        // Set flag to allow navigation even with unsaved changes
        // Enable Apply/Cancel buttons on OpStep tab since header has unsaved changes
        this.domain['allowNavigationWithUnsavedChanges'] = true;
        this.domain.applyOrCancelShow = true;

        // Navigate to Operation Step Relation tab
        $log.info('TFS-2093935-JMW-0005.18: Routing header validated. Navigating to Operation Step Relation tab. Save button will remain enabled.');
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
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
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


