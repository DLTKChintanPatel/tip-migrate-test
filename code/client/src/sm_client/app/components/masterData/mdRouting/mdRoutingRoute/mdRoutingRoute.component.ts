'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: Replacing UI-Router with NavigationService
import { Router } from '@angular/router';
// import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import * as lodash from 'lodash';
import { map } from "rxjs/operators";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "../../../../sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../../../utils/dateUtils";
import { hideModal, showModal } from "../../../../utils/htmlComponentUtils";
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from "../../../baseComponent.controller";
import { MdRoutingDomain } from "../mdRouting.domain";
import { MassUpdateWorkOrderComponent } from "../mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder.component";
import { MdRoutingRouteService } from "./mdRoutingRoute.service";
import MessageDialogBoxService from '../../../messageDialogBox/messageDialogBox.service';
import { MdRoutingCommonController } from '../mdRoutingCommon.controller';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { ValidateNumber } from 'src/sm_client/app/common/tipAttributeDirectives/validateNumber/validateNumber.directive';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';

@Component({
    selector: 'md-routing-route',
    templateUrl: './mdRoutingRoute.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        MassUpdateWorkOrderComponent,
        ValidateNumber,
        CapitalizeDirective
    ]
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

    constructor(mdRoutingRouteService : MdRoutingRouteService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, navigationService: NavigationService, tipSharedService: TipSharedService, public notificationService: NotificationService, protected router: Router){
        super("mdRoutingRoute", angularDataService, navigationService, mdRoutingDomain,  tipSharedService, router);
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
            this.routeCode = this.domain.routingData.routeCode;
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
            self.routeCode = self.domain.routingData.routeCode;
            self.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(self.routeCode.dateModified);
            self.lockStatusCheck(self.domain.routingData.routeCode.grouteCodePk, self.notificationService, self.domain);
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.routeCode = self.domain.routingData.routeCode;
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
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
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
        //         this.router.navigate(['error'], { queryParams: { "data": this.warningMessage }  });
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
        if ( this.routeCode.routeCode ) {
            if ( this.routeCode.routeNumber ) {
                this.saveRecord();
            } else {
                this.warningMessage = this.vari[0].BLANK_ROUTE_NUMBER;
                this.focusId = "routeNumber";
                showModal("#generalRoutingRouteWarningModal");
            }
        } else {
            this.warningMessage = this.vari[0].BLANK_ROUTE_CODE;
            this.focusId = "routeCode";
            showModal("#generalRoutingRouteWarningModal");
        }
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
                // TODO: Fix hlog usage - $log.info( 'routingList: ', data );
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
                    //data.data.routeCode.dateModifiedValue = this.dateToFrmtDateDetailedWithoutAmPm(data.data.routeCode.dateModified);
                    if ( this.domain.newRecord == true ) {
                        this.domain.routingList.push( data.routeCode );
                        this.domain.selectedRouting = data.routeCode;
                        this.domain.selectedRoutingIndex = ( this.domain.routingList.length - 1 );
                    } else {
                        this.domain.routingList[this.domain.selectedRoutingIndex] = data.routeCode;
                        this.domain.selectedRouting = data.routeCode;
                    }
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
                // TODO: Fix hlog usage - $log.info( 'routingList: ', data );
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal("#generalRoutingRouteWarningModal");
                } else {
                    this.domain.routingList.push( data.routeCode );
                    this.domain.selectedRouting = data.routeCode;
                    this.domain.selectedRoutingIndex = ( this.domain.routingList.length - 1 );

                    this.domain.routingData = data;
                    this.routeCode = data.routeCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                }
            } );
    }

    openMassUpdate() {
        this.massUpdateWorkOrderComponent.openMassUpdateWorkOrder(this, this.oldRouteCode, this.domain.routingData.routeCode?.routeRev, true);
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                // TODO: Fix hlog usage - $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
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

