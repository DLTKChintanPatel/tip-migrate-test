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
import BaseComponentController from "../../../baseComponent.controller";
import { MdRoutingDomain } from "../mdRouting.domain";
import { MassUpdateWorkOrderComponent } from "../mdRoutingOpStep/massUpdateWorkOrder/massUpdateWorkOrder.component";
import { MdRoutingRouteService } from "./mdRoutingRoute.service";
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';

@Component({
    selector: 'md-routing-route',
    templateUrl: './mdRoutingRoute.html',
})
export class MdRoutingRouteComponent extends BaseComponentController implements OnInit, OnDestroy{
    domain: MdRoutingDomain;
    mdRoutingRouteService: MdRoutingRouteService;
    angularDataService: AngularDataService;
    routeCode: any;
    historyRecord: any;
    focusId: string;
    oldRouteCode: any;
    @ViewChild(MassUpdateWorkOrderComponent) massUpdateWorkOrderComponent: MassUpdateWorkOrderComponent;
    isBUOracleERPIntegrated: boolean;

    constructor(mdRoutingRouteService : MdRoutingRouteService, angularDataService: AngularDataService, mdRoutingDomain: MdRoutingDomain, uiRouter: UIRouter, tipSharedService: TipSharedService){
        super("mdRoutingRoute", angularDataService, uiRouter, mdRoutingDomain,  tipSharedService);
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
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            self.routeCode = self.domain.routingData.routeCode;
            self.routeCode.dateModifiedValue = dateToFrmtDateDetailedWithoutAmPm(self.routeCode.dateModified);
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_SAVE', () => {
            self.saveRouting();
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

    saveRecord () {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "isNew":          this.domain.newRecord,
            "routeCode":      this.routeCode,
            "operationSteps": this.domain.routingData.operationSteps,
        };
        this.oldRouteCode = lodash.cloneDeep(this.domain.routingData.routeCode); // for mass update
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
        this.massUpdateWorkOrderComponent.openMassUpdateWorkOrder(this.oldRouteCode, this.domain.routingData.routeCode?.routeRev, true);
    }
}


