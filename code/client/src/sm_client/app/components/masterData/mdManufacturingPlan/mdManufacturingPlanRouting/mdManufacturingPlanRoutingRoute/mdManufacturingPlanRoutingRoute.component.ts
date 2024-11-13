// // LINT_TAG F1EE85B694093671990B31E54D449B88F3FE18DE18B8159906EFA8EF1917FD18
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import lodash from 'lodash';
import { AngularDataService } from '../../../../../common/dataservice/angularDataService.service';
import BaseComponentController from '../../../../baseComponent.controller';
import { MdManufacturingPlanDomain } from '../../mdManufacturingPlan.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { hideModal, showModal } from '../../../../../utils/htmlComponentUtils';
import { map } from 'rxjs/operators';
import { GridHelper } from '../../../../tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from '../../../../tipBasicComponents/grid/grid.component';
import { TipGridColumn } from '../../../../tipBasicComponents/grid/grid.types';
import { MdManufacturingPlanRoutingRouteService } from './mdManufacturingPlanRoutingRoute.service';
import { GRouteCode } from '../../../../../common/dataservice/domain/gRouteCode.model';
import {  MdManufacturingPlanRoutingComponent } from '../mdManufacturingPlanRouting.component';
@Component({
	selector: 'md-manufacturing-plan-routing-route',
    templateUrl: './mdManufacturingPlanRoutingRoute.html'
  })
export class MdManufacturingPlanRoutingRouteComponent extends BaseComponentController implements OnInit, OnDestroy{
    mdManufacturingPlanRoutingRouteService: MdManufacturingPlanRoutingRouteService;
    domain: MdManufacturingPlanDomain;
    gRouteCode: GRouteCode;
    historyRecord: GRouteCode;
    mdManufacturingPlanRoutingComponent : MdManufacturingPlanRoutingComponent;
    continueWithoutSaving: any;
    messageDialogBoxService: MessageDialogBoxService;
    focusId: string;

    constructor(mdManufacturingPlanRoutingRouteService : MdManufacturingPlanRoutingRouteService, angularDataService : AngularDataService,  mdManufacturingPlanDomain: MdManufacturingPlanDomain, uiRouter : UIRouter, tipSharedService: TipSharedService, mdManufacturingPlanRoutingComponent : MdManufacturingPlanRoutingComponent) {
        super("MdManufacturingPlanRoutingRoute", angularDataService, uiRouter, mdManufacturingPlanDomain,  tipSharedService);
   
        this.mdManufacturingPlanRoutingRouteService = mdManufacturingPlanRoutingRouteService;
        this.mdManufacturingPlanRoutingComponent = mdManufacturingPlanRoutingComponent;
        this.domain = mdManufacturingPlanDomain;
        this.setGRouteCode();

        this.historyRecord = {};
        this.domain.routingList = [];
        if (this.domain.newRouteRecord) {
            this.domain.routeRecordEdited = true;
        }

        if (this.domain.displayDetail == null) {
            this.domain.displayDetail = false;
        }

        let self = this;

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            this.setGRouteCode();
            this.domain.routeRecordEdited = true;
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            this.setGRouteCode();
            this.domain.routeCodeDataLoaded = true;
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_SAVE', () => {
            this.validateRecord();
        });


        this.deregisterTransitionOnStart = this.uiRouter.transitionService.onBefore({to: "**"}, transition => {
            if (this.domain.routeRecordEdited) {
                this.warningMessage = this.vari[0].SAVE_DATA_WARNING;
                showModal("#generalRoutingOpWarningModal");
            } else if (!transition.to().name.includes("routing") && this.mdManufacturingPlanRoutingComponent.canAddToPlan() && !this.continueWithoutSaving) {
                let goingToStateWithoutSaving = transition.to().name;
                this.tipSharedService.messageDialogBoxService.show(this.vari[0].WARN_ON_NO_ADD_TO_PLAN, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                    if (choice == this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.continueWithoutSaving = true;
                        this.uiRouter.stateService.go(goingToStateWithoutSaving, {});
                    }
                });
            }

        });
    }


    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    startedEditing () {
        this.domain.routeRecordEdited = true;
        this.domain.isNew = false;
    }

    validateRecord () {
        if ( this.gRouteCode.routeCode ) {
            if ( this.gRouteCode.routeNumber ) {
                this.saveRecord();
            } else {
                this.warningMessage = this.vari[0].BLANK_ROUTE_NUMBER;
                this.focusId = "routeNumber";
                showModal("#generalRoutingRouteWarningModal");
              //  angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
            }
        } else {
            this.warningMessage = this.vari[0].BLANK_ROUTE_CODE;
            this.focusId = "routeCode";
            showModal("#generalRoutingRouteWarningModal");
          //  angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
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
      //  angular.element( '#generalRoutingRouteWarningModal' ).modal( 'hide' );
        this.doFocus();
    }

    routeWarnNo() {
        hideModal("#duplicateRoutingRouteWarningModal");
      //  angular.element( '#duplicateRoutingRouteWarningModal' ).modal( 'hide' );
        this.doFocus();
    }

    saveRecord () {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "isNew":          this.domain.newRouteRecord,
            "routeCode":      this.gRouteCode,
            "operationSteps": this.domain.routingData.operationSteps,
        };
        this.domain.oldRouteCode = lodash.cloneDeep(this.domain.routingData.gRouteCode);
        this.mdManufacturingPlanRoutingRouteService.saveUpdateRouting( params )
            .subscribe( data => {
                $log.info( 'routingList: ', data );
                if ( data.message ) {
                    if ( data.message == "DUPLICATE_ROUTING" ) {
                        this.warningMessage = this.vari[0].DUPLICATE_ROUTING;
                        this.focusId = "routeCode";
                        showModal("#generalRoutingRouteWarningModal");
                        //angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
                    } else if ( data.message == "ROUTING_HISTORY_EXISTS" ) {
                        this.warningMessage = this.vari[0].ROUTING_HISTORY_EXISTS;
                        this.historyRecord = data.routeCode;
                        this.focusId = "routeCode";
                        showModal("#duplicateRoutingRouteWarningModal");
                       // angular.element( '#duplicateRoutingRouteWarningModal' ).modal( 'show' );
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal("#generalRoutingRouteWarningModal");
                       // angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
                    }
                } else {
                    if (data.routeCode) {
                        this.mdManufacturingPlanRoutingComponent.populateRouteFieldsOfCurrentSelectedPlan(data.routeCode, data.updatedPlan);
                    }
                    this.domain.routingData.gRouteCode = data.routeCode;
                    this.domain.routingData.operationSteps = data.operationSteps;
                    this.domain.clonedRoutingData = lodash.cloneDeep(this.domain.routingData);
                    this.setGRouteCode();
                    if (!this.domain.newRouteRecord) {
                        this.domain.currentScreenName = this.name;
                        this.domain.dispatchEvent("MASS_UPDATE_WORK_ORDER");
                    }
                    this.domain.newRouteRecord = false;
                    this.domain.routeRecordEdited = false;
                    this.mdManufacturingPlanRoutingComponent.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
                }
            } );
    }

    usehistory () {
        let params = {
            "planNumber":             this.domain.currentSelectedRecord.planNumber,
            "planRevision":           this.domain.currentSelectedRecord.planRevision,
            "mrpRouteRev":            this.domain.currentSelectedRecord.mrpRouteRev,
            "routeCode":              this.historyRecord,
            "businessUnit":           this.userData.businessUnit,
            "overwritePlanAlternate": false,
            "useHistory":             true
        };
        this.mdManufacturingPlanRoutingRouteService.addRouteToPlanForMfg( params )
            .subscribe( data => {
                $log.info( 'routingList: ', data );
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal("#generalRoutingRouteWarningModal");
                    //angular.element( '#generalRoutingRouteWarningModal' ).modal( 'show' );
                } else {
                    this.domain.routingList.push( data.routeCode );
                    this.domain.selectedRouting = data.routeCode;
                    this.domain.selectedRoutingIndex = ( this.domain.routingList.length - 1 );

                    this.domain.routingData = data;
                    //There are few cases where the application wants to access gRouteCode property from
                    // routinData object but in case of reactivation, routingData object does not have gRouteCode object as property
                    this.domain.routingData.gRouteCode = data.routeCode;
                    this.setGRouteCode();
                    if (data.routeCode) {
                        this.mdManufacturingPlanRoutingComponent.populateRouteFieldsOfCurrentSelectedPlan(data.routeCode, data.updatedPlan);
                    }
                    this.domain.newRouteRecord = false;
                    this.domain.routeRecordEdited = false;
                }
            } );
    }

    toggleHeader() {
        this.domain.displayDetail = !this.domain.displayDetail;
    }

    allowUpdatingRoute() {
        return !this.domain.findRoutingStart && !this.domain.routeScreenReadOnly && !this.objectIsEmpty(this.domain.routingData.gRouteCode)
        && this.domain.routingData.gRouteCode.planApprovalStatus == 'NEW';
    }

    setGRouteCode(): void {
        if (this.domain.routingData?.gRouteCode) {
            this.gRouteCode = this.domain.routingData.gRouteCode;
        } else {
            this.gRouteCode = {};
        }
    }
}

