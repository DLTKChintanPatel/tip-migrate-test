// LINT_TAG C640CB21153C86815C41F0E127C3D88FE5AEBDAC96C905F7206FBD1864F9ECA8
'use strict';
import $log from 'hlog';
import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import { map } from "rxjs/operators";
import { AngularDataService } from "../../../../common/dataservice/angularDataService.service";
import { TipSharedService } from "../../../../sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../../../utils/dateUtils";
import { hideModal, showModal } from "../../../../utils/htmlComponentUtils";
import BaseComponentController from "../../../baseComponent.controller";
import { MdRoutingDomain } from "../mdRouting.domain";
import { MassUpdateWorkOrderComponent } from "../mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder.component";
import { MdRoutingRouteService } from "./mdRoutingRoute.service";
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MdRoutingCommonController } from '../mdRoutingCommon';

@Component({
    selector: 'md-routing-route',
    templateUrl: './mdRoutingRoute.html',
})
export class MdRoutingRouteComponent extends MdRoutingCommonController implements OnInit, OnDestroy{
    domain: MdRoutingDomain;
    mdRoutingRouteService: MdRoutingRouteService;
    angularDataService: AngularDataService;
    @ViewChild(MassUpdateWorkOrderComponent) massUpdateWorkOrderComponent: MassUpdateWorkOrderComponent;
    isBUOracleERPIntegrated: boolean;

    constructor(mdRoutingRouteService : MdRoutingRouteService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, uiRouter: UIRouter, tipSharedService: TipSharedService){
        super("mdRoutingRoute", mdRoutingDomain,  tipSharedService);
        this.domain = mdRoutingDomain;
        // this.$stateParams = $stateParams;
           this.angularDataService = angularDataService;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingRouteService = mdRoutingRouteService;
        this.vari = this.angularDataService.returnLanguage();
        this.getBUIntegratedInterfaceInfo("ORACLE").then(data => {
            this.isBUOracleERPIntegrated = data;
        }); 
        if ( this.domain.routingData ) {
            this.domain.routeCode = this.domain.routingData.routeCode;
            if (this.domain.routeCode) {
                this.domain.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(this.domain.routeCode.dateModified);
            }
        } else {
            this.domain.routeCode = {};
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
            self.domain.routeCode = self.domain.routingData.routeCode;
            self.domain.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(self.domain.routeCode.dateModified);
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.domain.routeCode = self.domain.routingData.routeCode;
            self.domain.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(self.domain.routeCode.dateModified);
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_SAVE', () => {
            self.validateRecord();
        });
       
        this.deregisterTransitionOnStart = this.uiRouter.transitionService.onBefore({to: "**"}, transition => {
            if (self.domain.recordEdited) {
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                showModal("#generalRoutingOpWarningModal");
            }
        });

        this.appyMenuAccess();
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
    }

    validateRoutingRecord() {
        if (isNullOrEmpty(this.routeCode.routeCode)) {
            this.warningMessage = this.getVariMessage('BLANK_ROUTE_CODE');
            this.focusId = "routeCode";
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
            return false;
        }

        if (isNullOrEmpty(this.routeCode.routeNumber)) {
            this.warningMessage = this.getVariMessage('BLANK_ROUTE_NUMBER');
            this.focusId = "routeNumber";
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                this.doFocus();
            });
            return false;
        }

        if (isNullOrEmpty(this.routeCode.hostOrganization)) {
            this.warningMessage = "Please Enter Host organization";
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (isNullOrEmpty(this.routeCode.mrpRouteRev) && this.domain.fromHost) {
            this.warningMessage = "Please Enter Host Mrp Route Revision";
            this.tipSharedService.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }

    saveRouting () {
        if (this.validateRoutingRecord()) {
            this.saveRecord();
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
                    this.domain.routingList.push( data.routeCode );
                    this.domain.selectedRouting = data.routeCode;
                    this.domain.selectedRoutingIndex = ( this.domain.routingList.length - 1 );

                    this.domain.routingData = data;
                    this.domain.routeCode = data.routeCode;
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;
                }
            } );
    }

    openMassUpdate() {
        this.massUpdateWorkOrderComponent.openMassUpdateWorkOrder(this.oldRouteCode, this.domain.routingData.routeCode?.routeRev, true);
    }
}


