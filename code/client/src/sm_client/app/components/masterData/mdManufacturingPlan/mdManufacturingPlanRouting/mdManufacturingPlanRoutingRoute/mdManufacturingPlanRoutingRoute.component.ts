'use strict';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../baseComponent.controller';
import { MdManufacturingPlanDomain } from '../../mdManufacturingPlan.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { hideModal, showModal } from '../../../../../utils/htmlComponentUtils';
import { MdManufacturingPlanRoutingRouteService } from './mdManufacturingPlanRoutingRoute.service';
import { GRouteCode } from 'src/sm_client/app/common/dataservice/domain/gRouteCode.model';
import { MdManufacturingPlanRoutingComponent } from '../mdManufacturingPlanRouting.component';
import { objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { MdManufacturingPlanRoutingDomain } from '../mdManufacturingPlanRouting.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { MdManufacturingPlanRoutingCommonController } from '../MdManufacturingPlanRoutingCommonController.controller';
import { CapitalizeDirective } from 'src/sm_client/app/common/tipAttributeDirectives/capitalize/capitalize.directive';
import { TipTrueFalseValueDirective } from 'src/sm_client/app/common/tipAttributeDirectives/tipTrueFalseValue/tipTrueFalseValue.directive';
@Component({
	selector: 'md-manufacturing-plan-routing-route',
    templateUrl: './mdManufacturingPlanRoutingRoute.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        CapitalizeDirective,
        TipTrueFalseValueDirective
    ],  })
export class MdManufacturingPlanRoutingRouteComponent extends MdManufacturingPlanRoutingCommonController implements OnInit, OnDestroy{
    mdManufacturingPlanRoutingRouteService: MdManufacturingPlanRoutingRouteService;
    domain: MdManufacturingPlanDomain;
    gRouteCode: GRouteCode;
    historyRecord: GRouteCode;
    mdManufacturingPlanRoutingComponent : MdManufacturingPlanRoutingComponent;
    messageDialogBoxService: MessageDialogBoxService;
    focusId: string;
    mfgRoutingDomain: MdManufacturingPlanRoutingDomain;
    planAccessType: string;

    constructor(mdManufacturingPlanRoutingRouteService : MdManufacturingPlanRoutingRouteService, angularDataService : AngularDataService, mdManufacturingPlanDomain: MdManufacturingPlanDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mdManufacturingPlanRoutingComponent : MdManufacturingPlanRoutingComponent, mfgRoutingDomain: MdManufacturingPlanRoutingDomain, public notificationService: NotificationService, protected router: Router) {
        super("MdManufacturingPlanRoutingRoute", angularDataService, navigationService, mdManufacturingPlanDomain,  tipSharedService, mfgRoutingDomain, router);
   
        this.mdManufacturingPlanRoutingRouteService = mdManufacturingPlanRoutingRouteService;
        this.mdManufacturingPlanRoutingComponent = mdManufacturingPlanRoutingComponent;
        this.domain = mdManufacturingPlanDomain;
        this.mfgRoutingDomain = mfgRoutingDomain;
        this.setGRouteCode();

        this.historyRecord = {};
        this.domain.routingList = [];
        if (this.domain.newRouteRecord()) {
            this.domain.routeRecordEdited.set(true);
        }
        this.domain.routeScreenReadOnly.set(false);
        this.planAccessType = this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N";
                
        // Fix Bug #2319898 + regression fix: Accept Edit access from either SFE Routing or MD Routing
        const hasRoutingEditAccess = this.userData.menuAccessMap.SFEfrmGRouting827?.accessType == 'E'
            || this.userData.menuAccessMap.MDfrmRouting953?.accessType == 'E';
        if ( !hasRoutingEditAccess || !this.domain.ifMfgPlanLatest() || this.planAccessType != 'E') {
            this.domain.routeScreenReadOnly.set(true);
        }
        if (!objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.routeScreenReadOnly.set(this.domain.routeScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus != "NEW"
            || this.domain.currentSelectedRecord.rStatus == 'I' || this.domain.getDisableUpdatedPlanStatus());
        } else {
            this.domain.routeScreenReadOnly.set(true);
        }

        if (this.domain.displayDetail() == null) {
            this.domain.displayDetail.set(false);
        }

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            this.setGRouteCode();
            this.domain.routeRecordEdited.set(true);
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            this.setGRouteCode();
            this.domain.routeCodeDataLoaded.set(true);
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_SAVE', () => {
            this.validateRecord();
        });

        this.subscribeToEventQueueService(this.mfgRoutingDomain, "SET_SCREEN_VIEW_ONLY", () => {
            this.domain.routeScreenReadOnly.set(true);
        });

        this.subscribeToEventQueueService(this.mfgRoutingDomain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            this.navigateWithReload(this.tipSharedService.stateInfoService.getCurrentState(), {});
        });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    startedEditing () {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.setGRouteCode();
            this.domain.routeScreenReadOnly.set(true);
            return;
        }
        this.domain.routeRecordEdited.set(true);
        this.domain.isNew.set(false);

        if (this.domain?.routingData?.gRouteCode?.grouteCodePk > 0) {
            this.lockRecord(this.domain.routingData.gRouteCode.grouteCodePk, this.mfgRoutingDomain);
        }
    }

    validateRecord () {
        if ( this.gRouteCode.routeCode ) {
            if ( this.gRouteCode.routeNumber ) {
                this.saveRecord();
            } else {
                this.warningMessage = this.lang().BLANK_ROUTE_NUMBER;
                this.focusId = "routeNumber";
                showModal("#generalRoutingRouteWarningModal");
            }
        } else {
            this.warningMessage = this.lang().BLANK_ROUTE_CODE;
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
        // Convert boolean hostManaged to string format expected by database
        if (typeof this.gRouteCode.hostManaged === 'boolean') {
            this.gRouteCode.hostManaged = this.gRouteCode.hostManaged ? 'T' : 'F';
        }

        let params = {
            "businessUnit":   this.userData.businessUnit,
            "isNew":          this.domain.newRouteRecord(),
            "routeCode":      this.gRouteCode,
            "operationSteps": this.domain.routingData.operationSteps,
        };
        this.domain.oldRouteCode = lodash.cloneDeep(this.domain.routingData.gRouteCode);
        this.mdManufacturingPlanRoutingRouteService.saveUpdateRouting( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'routingList: ', data );
                if ( data.message ) {
                    if ( data.message == "DUPLICATE_ROUTING" ) {
                        this.warningMessage = this.lang().DUPLICATE_ROUTING;
                        this.focusId = "routeCode";
                        showModal("#generalRoutingRouteWarningModal");
                    } else if ( data.message == "ROUTING_HISTORY_EXISTS" ) {
                        this.warningMessage = this.lang().ROUTING_HISTORY_EXISTS;
                        this.historyRecord = data.routeCode;
                        this.focusId = "routeCode";
                        showModal("#duplicateRoutingRouteWarningModal");
                    } else {
                        this.warningMessage = this.getVariMessage(data.message);
                        showModal("#generalRoutingRouteWarningModal");
                    }
                } else {
                    if (data.routeCode) {
                        this.mdManufacturingPlanRoutingComponent.populateRouteFieldsOfCurrentSelectedPlan(data.routeCode, data.updatedPlan);
                        this.resetRecordSubscription(this.domain.oldRouteCode.grouteCodePk, data.routeCode.grouteCodePk, this.notificationService, this.mfgRoutingDomain);
                    }
                    this.domain.routingData.gRouteCode = data.routeCode;
                    this.mdManufacturingPlanRoutingComponent.routingDataVersion.update(v => v + 1);
                    this.domain.routingData.operationSteps = data.operationSteps;
                    this.domain.clonedRoutingData = lodash.cloneDeep(this.domain.routingData);
                    this.setGRouteCode();
                    if (!this.domain.newRouteRecord()) {
                        this.domain.currentScreenName.set(this.name);
                        this.domain.dispatchEvent("MASS_UPDATE_WORK_ORDER");
                    }
                    this.domain.newRouteRecord.set(false);
                    this.domain.routeRecordEdited.set(false);
                    this.mdManufacturingPlanRoutingComponent.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
                }
            } );
    }

    usehistory () {
        let params = {
            "planNumber":             this.domain.currentSelectedRecord.planNumber,
            "planRevision":           this.domain.currentSelectedRecord.planRevision,
            "routingRevision":        this.domain.currentSelectedRecord.routingRevision,  // TFS-2506384: Changed from mrpRouteRev
            "routeCode":              this.historyRecord,
            "businessUnit":           this.userData.businessUnit,
            "overwritePlanAlternate": false,
            "useHistory":             true
        };
        this.mdManufacturingPlanRoutingRouteService.addRouteToPlanForMfg( params )
            .subscribe( data => {
                // TODO: Fix hlog usage - $log.info( 'routingList: ', data );
                if ( data.message ) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal("#generalRoutingRouteWarningModal");
                } else {
                    this.domain.routingList.push( data.routeCode );
                    this.domain.selectedRouting = data.routeCode;
                    this.domain.selectedRoutingIndex.set( this.domain.routingList.length - 1 );

                    this.domain.routingData = data;
                    //There are few cases where the application wants to access gRouteCode property from
                    // routinData object but in case of reactivation, routingData object does not have gRouteCode object as property
                    this.domain.routingData.gRouteCode = data.routeCode;
                    this.mdManufacturingPlanRoutingComponent.routingDataVersion.update(v => v + 1);
                    this.setGRouteCode();
                    if (data.routeCode) {
                        this.mdManufacturingPlanRoutingComponent.populateRouteFieldsOfCurrentSelectedPlan(data.routeCode, data.updatedPlan);
                        this.lockStatusCheck(data.routeCode.grouteCodePk, this.notificationService, this.mfgRoutingDomain);
                    }
                    this.domain.newRouteRecord.set(false);
                    this.domain.routeRecordEdited.set(false);
                }
            } );
    }

    toggleHeader() {
        this.domain.displayDetail.set(!this.domain.displayDetail());
    }

    allowUpdatingRoute() {
        this.mdManufacturingPlanRoutingComponent.routingDataVersion();
        return !this.domain.findRoutingStart() && !this.domain.routeScreenReadOnly() && !objectIsEmpty(this.domain.routingData.gRouteCode)
        && this.domain.routingData.gRouteCode.planApprovalStatus == 'NEW';
    }

    setGRouteCode(): void {
        if (this.domain.routingData?.gRouteCode) {
            this.gRouteCode = this.domain.routingData.gRouteCode;
            if (this.domain.routingData.gRouteCode.grouteCodePk > 0) {
                this.lockStatusCheck(this.domain.routingData.gRouteCode.grouteCodePk, this.notificationService, this.mfgRoutingDomain);
            }
        } else {
            // Initialize with default values to prevent undefined checkbox state
            this.gRouteCode = {
                hostManaged: "F"
            };
        }
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean> {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        super.cleanup(eventType);
        if (eventType != "stateChange") {
            return true;
        } else if (this.domain.routeRecordEdited() && transitionInfo.goingToState != transitionInfo.leavingState) {
            this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK)
            return false;
        } else if (!transitionInfo.goingToState.includes("routing") && this.mdManufacturingPlanRoutingComponent.canAddToPlan()) {
            return this.showMessageBox('WARN_ON_NO_ADD_TO_PLAN', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                return choice == this.enums.MESSAGE_DIALOG_BOX.YES;
            });
        }
        return true;
    }
}

