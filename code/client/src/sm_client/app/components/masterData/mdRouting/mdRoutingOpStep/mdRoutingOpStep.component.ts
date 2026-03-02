// LINT_TAG 7107D80B3466CB12321C31DAD2625209F31220ADCB7B78ED3EC0479A67B4A4E6
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import $log from 'hlog';
import lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { showModal } from '../../../../utils/htmlComponentUtils';
import { dateToFrmtDate } from '../../../../utils/dateUtils';
import { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { DepartmentFindFormComponent } from '../../../common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { OperationFindFormComponent } from '../../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { WorkCenterFindFormComponent } from '../../../common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from '../../../tipBasicComponents/grid/grid.types';
import { GridHelper } from '../../../tipBasicComponents/grid/gridHelper.util';
import { MdRoutingComponent } from '../mdRouting.component';
import { MdRoutingDomain } from '../mdRouting.domain';
import { MdRoutingOpStepService } from './mdRoutingOpStep.service';
import { ValueChangedEvent } from 'devextreme/ui/text_box';
import { ColumnEditCellTemplateData } from 'devextreme/ui/data_grid';
import { MassUpdateWorkOrderComponent } from './massUpdateWorkOrder/massUpdateWorkOrder.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { positiveIntegerValidation } from 'src/sm_client/app/utils/numberUtils';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { MdRoutingCommonController } from '../mdRoutingCommon.controller';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

@Component({
    selector: 'md-routing-op-step',
    templateUrl: './mdRoutingOpStep.html',
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        MassUpdateWorkOrderComponent,
        DxTextBoxModule,
        OperationFindFormComponent,
        WorkCenterFindFormComponent,
        DepartmentFindFormComponent
    ],})
export class MdRoutingOpStepComponent extends MdRoutingCommonController implements OnInit, OnDestroy {
    domain: MdRoutingDomain;
    messageDialogBoxService: any;
    angularDataService: AngularDataService;
    mdRoutingOpStepService: MdRoutingOpStepService;
    operationCodes: any[];
    opStepListGridData: any[];
    gridListContainer: string;
    opStepListGenericName: string;
    opRecordedEdited: boolean;
    opNewRecord: boolean;
    newRec: number;
    continueModel: any[];
    forceNavigateToRouteTab: boolean;
    mdRoutingComponent: MdRoutingComponent;
    @ViewChild('opStepGridListComponent') opStepGridListComponent: GridComponent;
    operationFindFormComponent = new LazyLoadedChildHelper<OperationFindFormComponent>();
    @ViewChild(OperationFindFormComponent) set operationFindFormComponentInit(element: OperationFindFormComponent) {
        this.operationFindFormComponent.componentSetter(element);
    }
    departmentFindFormComponent = new LazyLoadedChildHelper<DepartmentFindFormComponent>();
    @ViewChild(DepartmentFindFormComponent) set departmentFindFormComponentInit(element: DepartmentFindFormComponent) {
        this.departmentFindFormComponent.componentSetter(element);
    }
    workCenterFindFormComponent = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    @ViewChild(WorkCenterFindFormComponent) set workCenterFindFormComponentInit(element: WorkCenterFindFormComponent) {
        this.workCenterFindFormComponent.componentSetter(element);
    }
    @ViewChild(MassUpdateWorkOrderComponent) massUpdateWorkOrderComponent : MassUpdateWorkOrderComponent;
    opStepGridHelper: GridHelper;
    selectedStepIndex: number;
    selectedStep: any;
    selectedStepCopy: any;
    oldRouteCode: any;
    gridListConfig: TipGridConfig<any>;
    gridKey: any;
    opFindFormParams: any;
    // TFS-2093935-JMW-0005.22: Feature flag for transtat tracking
    transtatEnabled: boolean = true;
    // TFS-2093935-JMW-0005.24: Track what was modified for correct save behavior
    // This ensures only changed data is saved, resulting in correct audit trail increments
    headerModified: boolean = false;
    opStepsModified: boolean = false;

    constructor(mdRoutingOpStepService : MdRoutingOpStepService, mdRoutingDomain: MdRoutingDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, mdRoutingComponent: MdRoutingComponent, public notificationService: NotificationService, protected router: Router){
        super("mdRoutingOpStep", angularDataService, navigationService, mdRoutingDomain,  tipSharedService, router);
        this.domain = mdRoutingDomain;
        // this.$stateParams = $stateParams;
        this.angularDataService = angularDataService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.angularDataService = angularDataService;
        this.mdRoutingComponent = mdRoutingComponent;
        this.userData = this.angularDataService.getUser().getUserData();
        this.mdRoutingOpStepService = mdRoutingOpStepService;
        this.vari = this.angularDataService.returnLanguage();
        this.operationCodes = [];
        this.getOperationCodes();
        //this.findFormLoaded = {};

        this.opStepListGridData = [];
        this.gridListContainer = 'routingOpStepGridListContainer';
        this.opStepListGenericName = "routingOpStepListGenericName";

        if (this.domain.routingData && this.domain.routingData.operationSteps) {
            // Clone to prevent modifying domain.routingData.operationSteps directly
            this.opStepListGridData = lodash.cloneDeep(this.domain.routingData.operationSteps);
            this.fillOpCodeDesc();
        }
        // TFS-2093935-JMW-0012.05: Preserve applyOrCancelShow if set by Copy Routing, otherwise set to false
        this.domain.applyOrCancelShow = this.domain.applyOrCancelShow === true;

        this.opRecordedEdited = false;
        this.opNewRecord = false;
        this.newRec = 0;
        this.continueModel = [];

        if ( !this.vari ) {
            this.initLanguage();
        }

        let self = this;

        if (self.domain.routingData) {
            self.domain.isRouteReadOnly = (self.domain.routingData.routeCode &&
                                            self.domain.routingData.routeCode.planNumber &&
                                            self.domain.routingData.routeCode.planNumber > 0) || false;
        } else {
            self.domain.isRouteReadOnly = true;
        }

        if (this.domain.accessType == "V" || (self.domain.routingData && self.domain.routingData.routeCode && self.domain.routingData.routeCode.businessUnit != self.userData.businessUnit)) {
            self.domain.screenIsViewOnly = true;
        } else {
            self.domain.screenIsViewOnly = false;
        }

        self.forceNavigateToRouteTab = false;

        // TFS-2093935-JMW-0005.24: Read headerModified flag from domain if set by Routing Tab
        if (this.domain['headerModified']) {
            this.headerModified = this.domain['headerModified'];
            $log.info('TFS-2093935-JMW-0005.24: Header was modified in Routing Tab, headerModified=true');
        }

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            this.forceNavigateToRouteTab = true;
            this.mdRoutingComponent.navigateToRouteTab();
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            self.domain.isRouteReadOnly = (self.domain.routingData.routeCode &&
                self.domain.routingData.routeCode.planNumber &&
                self.domain.routingData.routeCode.planNumber > 0) || false;
            if (this.domain.accessType == "V" || (self.domain.routingData && self.domain.routingData.routeCode && self.domain.routingData.routeCode.businessUnit != self.userData.businessUnit)) {
                self.domain.screenIsViewOnly = true;
            } else {
                self.domain.screenIsViewOnly = false;
            }
            // Clone to prevent modifying domain.routingData.operationSteps directly
            self.opStepListGridData = lodash.cloneDeep(self.domain.routingData.operationSteps);

            // TFS-2093935-JMW-0007.01 & JMW-0007.02: Sync fromHost with hostManaged when routing loads
            self.syncFromHostWithHostManaged(self.opStepListGridData);

            self.fillOpCodeDesc();

            // TFS-2093935-JMW-0005.24: Reset modification flags when routing changes (new record loaded)
            self.headerModified = false;
            self.opStepsModified = false;
            self.domain['headerModified'] = false;
            let dataGrid = this.opStepGridListComponent.getGridInstance();
            self.updateColumnEditOption(self, dataGrid);
            if (self.opStepListGridData.length > 0) {
                self.selectedStepIndex = 0;
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
                self.opRecordedEdited = false;
                dataGrid.selectRows(self.selectedStep, false);
            }
            self.opRecordedEdited = false;
            self.lockStatusCheck(self.domain.routingData.routeCode.grouteCodePk, self.notificationService, self.domain);
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.domain.screenIsViewOnly = true;
            this.domain.isRouteReadOnly = true;
            let dataGrid = this.opStepGridListComponent.getGridInstance();
            this.updateColumnEditOption(this, dataGrid);
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            // Clone to prevent modifying domain.routingData.operationSteps directly
            self.opStepListGridData = lodash.cloneDeep(self.domain.routingData.operationSteps);
            self.fillOpCodeDesc();
            //this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });

        // TFS-2093935-JMW-0005.19 & JMW-0007.07: Handle Save button click when on Operation Step Relation tab
        // Check if non-deleted operation steps exist and show PREVENT-UM-0001 warning if none
        // EXCEPTION: For Host Managed routings, allow saving even if all steps are deleted
        this.subscribeToEventQueueService(this.domain, 'ROUTING_SAVE', () => {
            

            // Check if non-deleted operation steps exist
            let nonDeletedSteps = self.opStepListGridData ? self.opStepListGridData.filter(step => step.transtat !== 'D') : [];

            if ((!nonDeletedSteps || nonDeletedSteps.length === 0)) {
                // TFS-2093935-JMW-0005.19: Show PREVENT-UM-0001 warning
                self.warningMessage = self.vari[0].ROUTING_OPERATION_STEP_REQUIRED;
                self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                $log.info('TFS-2093935-JMW-0005.19: PREVENT-UM-0001 warning shown - no non-deleted operation steps exist (non-Host-Managed routing)');
                // TFS-2093935-JMW-0005.20: Cancel save attempt, stay on OpStep tab (implicit by returning)
            } else {
                // Operation steps exist OR it's a Host Managed routing, trigger apply
                $log.info('Triggering apply - either operation steps exist or Host Managed routing with deletions');
                self.applyStepRelation();
            }
        }); 

    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit(): void{
        this.opStepGridHelper = new GridHelper(this.tipSharedService.angularDataService, this.gridListContainer, this.opStepListGenericName, this.opStepGridListComponent.getGridInstance());
        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.lockStatusCheck(this.domain.routingData.routeCode.grouteCodePk, this.notificationService, this.domain);
        }
    }

    /**
     * TFS-2093935-JMW-0005.22, JMW-0005.23 & JMW-0007.03: Initialize transtat property for operation steps
     * Sets transtat to null for existing rows, or 'A' for rows with fromHost='T' AND hostManaged='T'
     * JMW-0007.03: Ensures inserted rows with fromHost='T' and transtat=NULL have transtat='A'
     * @param rows - Array of operation step objects
     */
    initializeTranstat(rows: any[]) {
        if (!rows || !Array.isArray(rows)) {
            return;
        }

        // Check if routing is Host Managed
        const isHostManaged = this.domain?.routingData?.routeCode?.hostManaged === 'T';

        rows.forEach(row => {
            // Initialize transtat if not already set
            if (row.transtat === undefined) {
                row.transtat = null;
            }

            // TFS-2093935-JMW-0005.23 & JMW-0007.03: Set transtat='A' when From Host is 'T' and transtat is NULL
            // JMW-0007.03: Ensures inserted rows with fromHost='T' always have transtat='A'
            // Only set if routing is Host Managed
            if (isHostManaged &&
                (row.fromHost === 'T' || row.fromHost === true) &&
                (row.transtat === null || row.transtat === undefined)) {
                row.transtat = 'A';
                $log.info('Set transtat=A for From Host row (Host Managed routing)', row);
            }
        });
    }

    /**
     * TFS-2093935-JMW-0007.01 & JMW-0007.02: Sync all fromHost values with hostManaged
     * - JMW-0007.02: If hostManaged='T' → set all fromHost='T' (checked, read-only)
     * - JMW-0007.01: If hostManaged≠'T' → set all fromHost='F' (unchecked, read-only)
     * - fromHost checkbox is ALWAYS read-only and ALWAYS mirrors hostManaged
     * @param rows - Array of operation step objects
     */
    syncFromHostWithHostManaged(rows: any[]): void {
        if (!rows || !Array.isArray(rows) || rows.length === 0) {
            return;
        }

        // Determine target value based on hostManaged
        const isHostManaged = this.domain?.routingData?.routeCode?.hostManaged === 'T';
        const targetFromHostValue = isHostManaged ? 'T' : 'F';

        // Sync all rows
        let changedCount = 0;
        rows.forEach(row => {
            if (row.fromHost !== targetFromHostValue) {
                row.fromHost = targetFromHostValue;
                changedCount++;
            }
        });

        if (changedCount > 0) {
            $log.info(`Synced ${changedCount} row(s) - fromHost='${targetFromHostValue}' (hostManaged=${this.domain.routingData.routeCode.hostManaged})`);
        }
    }

    updateColumnEditOption(self, dataGrid) {
        dataGrid.beginUpdate();
        dataGrid.columnOption( "stepOrder", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "stepOrderDesc", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "stepOrderSub", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "launchExternalType", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "opControlInspection", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "opControlManufacturing", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "opControlOsp", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "deptCode", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "workCenter", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "reworkStep", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "reworkType", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "operationHours", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "altOperation", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "priorityOverrideType", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "routingSequenceId", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "alternateGrp", "allowEditing", !self.domain.isRouteReadOnly );
        dataGrid.columnOption( "operator", "allowEditing", !self.domain.isRouteReadOnly );

        // Enabling a readonly column is not automatically removing the readonly css style. Removing it manually.
        if (!self.domain.isRouteReadOnly) {
            // We tried to remove only readonly css from the column but unable to access other applied css.
            // As of now no other css is added to the column so we are removing all css along with readonly.
            dataGrid.columnOption( "stepOrder", "cssClass", "" );
            dataGrid.columnOption( "stepOrderDesc", "cssClass", "" );
            dataGrid.columnOption( "stepOrderSub", "cssClass", "" );
            dataGrid.columnOption( "launchExternalType", "cssClass", "" );
            dataGrid.columnOption( "opControlInspection", "cssClass", "" );
            dataGrid.columnOption( "opControlManufacturing", "cssClass", "" );
            dataGrid.columnOption( "opControlOsp", "cssClass", "" );
            dataGrid.columnOption( "deptCode", "cssClass", "" );
            dataGrid.columnOption( "workCenter", "cssClass", "" );
            dataGrid.columnOption( "reworkStep", "cssClass", "" );
            dataGrid.columnOption( "reworkType", "cssClass", "" );
            dataGrid.columnOption( "operationHours", "cssClass", "" );
            dataGrid.columnOption( "altOperation", "cssClass", "" );
            dataGrid.columnOption( "priorityOverrideType", "cssClass", "" );
            dataGrid.columnOption( "routingSequenceId", "cssClass", "" );
            dataGrid.columnOption( "alternateGrp", "cssClass", "" );
            dataGrid.columnOption( "operator", "cssClass", "" );
        }
        dataGrid.endUpdate();
    }

    canEditOpStep(data) {
        return !this.domain.alwEditRouteInspStepOnly || this.domain.allowedOpMethods.includes(lodash.get(data, "launchExternalType", ""));
    }

    addStepRelation() {
        if (this.selectedStep == null || this.saveStepRelation()) {
            var self = this;
            //this.domain.recordEdited = true;
            // Mark operation steps as modified (but don't call recordEdited() as we're adding, not editing)
            this.opStepsModified = true;
            this.opNewRecord = true;
            //gridAddRow(this.gridListContainer);
            // TFS-2093935-JMW-0007.01 & JMW-0007.02: Set fromHost to mirror hostManaged (always read-only)
            const isHostManaged = self.domain.routingData.routeCode.hostManaged === 'T';
            let fromHostValue = isHostManaged ? 'T' : 'F';
            $log.info(`Setting fromHost='${fromHostValue}' for new operation step (hostManaged=${self.domain.routingData.routeCode.hostManaged})`);

            let params = {
                "stepOrderSub":           1,
                "routeNumber":            self.domain.routingData.routeCode.routeNumber,
                "altOperation":           "N",
                "launchExternalType":     !self.domain.alwEditRouteInspStepOnly ? "N" : "I",
                "routingSequenceId":      self.domain.routingData.routeCode.routingSequenceId,
                "opControlInspection":    'F',
                "opControlManufacturing": 'F',
                "opControlOsp":           'F',
                "fromHost":               fromHostValue,
                "reworkStep":             'F',
                "operationCode":          "",
                "planNumber":             0,
                "planRevision":           0,
                "operator":               "",
                // TFS-2093935-JMW-0013.03: Date effectiveness fields
                "startDate":              new Date(),  // Default to current date
                "endDate":                null,         // Optional field
                // TFS-2093935-JMW-0005.22: Mark new row as 'Add' (only for Host Managed)
                "transtat":               isHostManaged ? 'A' : null
            };

            // TFS-2093935-JMW-0007.04: Populate host fields when fromHost='T' (From Host selected)
            if (isHostManaged) {
                params["hostOrganization"] = self.domain.routingData.routeCode.hostOrganization;
                params["hostMrpType"] = self.domain.routingData.routeCode.hostMrpType;
                params["hostLastImportDate"] = dateToFrmtDate(new Date());
                $log.info(`Populated host fields for new row - hostOrganization='${params["hostOrganization"]}', hostMrpType='${params["hostMrpType"]}', hostLastImportDate='${params["hostLastImportDate"]}'`);
            }

            this.selectedStepIndex = this.selectedStepIndex != null ? this.selectedStepIndex + 1 : this.opStepListGridData.length;
            if (this.selectedStepIndex > this.opStepListGridData.length) {
                this.selectedStepIndex = this.opStepListGridData.length;
            }
            this.opStepListGridData.splice(this.selectedStepIndex, 0, params);
            this.selectedStep = params;
            this.newRec = this.selectedStepIndex;
            let dataGrid = this.opStepGridListComponent.getGridInstance();
            dataGrid.selectRowsByIndexes( [this.selectedStepIndex] );
        }
    }

    RowValidation(data, applyingStepList) {
        let response = true;
        if (data.stepOrder) {
            if (data.operationCode) {
                var duplicate = 0;
                for (var i = 0; i < this.opStepListGridData.length;i++) {
                    if ((this.opStepListGridData[i].stepOrder == data.stepOrder) &&
                    ((this.opStepListGridData[i].stepOrderSub == data.stepOrderSub))) {
                        duplicate++;
                    }
                }
                if (duplicate > 1) {
                    response = false;
                    this.warningMessage = this.vari[0].DUPLICATE_ROUTING_STEP;
                    showModal("#generalRoutingOpWarningModal");
                }
            } else {
                response = false;
                this.warningMessage = this.vari[0].BLANK_OPERATION_CODE;
                showModal("#generalRoutingOpWarningModal");
            }
        } else {
            response = false;
            this.warningMessage = this.vari[0].BLANK_STEP_ORDER;
            showModal("#generalRoutingOpWarningModal");
        }

        if (data.opControlInspection == "T" && data.launchExternalType != "I") {
            if (data.opControlInspection == "T" && data.launchExternalType != "S") {
                response = false;
                this.warningMessage = this.vari[0].OPERATION_CODE_INSPECTION;
                showModal("#generalRoutingOpWarningModal");
            }
        }

        if (data.opControlInspection != "T" && data.launchExternalType != "N" && data.launchExternalType != "P") {
            response = false;
            this.warningMessage = this.vari[0].OPERATION_CODE_NOT_INSPECTION;
            showModal("#generalRoutingOpWarningModal");
        }

        if (this.domain.routingData.routeCode.planNumber === 0) {
            response = response && this.opStepListValid(data, applyingStepList);
        }

        // TFS-2093935-JMW-0013.04, 0013.06, 0013.09: Date effectiveness validation
        if (!this.validateOperationStepDates(data)) {
            response = false;
        }

        return response;
    }

    /**
     * Validate operation step date effectiveness
     * TFS-2093935-JMW-0013.04, 0013.06, 0013.09
     */
    validateOperationStepDates(data): boolean {
        // PREVENT-UM-0002: Start Date is required
        if (!data.startDate || data.startDate === null || data.startDate === '') {
            this.warningMessage = this.vari[0].STARTING_DATE_REQUIRED;
            // TFS-2093935-JMW-0013.05: Focus to Start Date after modal closes
            $('#generalRoutingOpWarningModal').one('hidden.bs.modal', () => {
                this.setFocusToDateField(data, 'startDate');
            });
            showModal("#generalRoutingOpWarningModal");
            return false;
        }

        // PREVENT-UM-0004: End Date >= Start Date
        if (data.endDate && data.startDate) {
            const startTime = new Date(data.startDate).getTime();
            const endTime = new Date(data.endDate).getTime();

            if (endTime < startTime) {
                this.warningMessage = this.vari[0].VERIFY_ENDING_DATE;
                // TFS-2093935-JMW-0013.10: Focus to End Date after modal closes
                $('#generalRoutingOpWarningModal').one('hidden.bs.modal', () => {
                    this.setFocusToDateField(data, 'endDate');
                });
                showModal("#generalRoutingOpWarningModal");
                return false;
            }
        }

        // PREVENT-UM-0003: Sub-step start date validation
        const parentSubStep = this.findParentSubStep(data.stepOrder);

        if (parentSubStep && data.startDate) {
            const currentStepTime = new Date(data.startDate).getTime();

            if (parentSubStep.stepOrderSub === data.stepOrderSub) {
                // This IS the parent substep - check that its date is <= all other substeps
                const childSubSteps = this.opStepListGridData.filter(step =>
                    step.stepOrder === data.stepOrder && step.stepOrderSub > data.stepOrderSub
                );

                for (const childStep of childSubSteps) {
                    if (childStep.startDate) {
                        const childStepTime = new Date(childStep.startDate).getTime();
                        if (currentStepTime > childStepTime) {
                            this.warningMessage = this.vari[0].VERIFY_ASSO_STEP_ORDER;
                            // TFS-2093935-JMW-0013.07: Focus to Start Date after modal closes
                            $('#generalRoutingOpWarningModal').one('hidden.bs.modal', () => {
                                this.setFocusToDateField(data, 'startDate');
                            });
                            showModal("#generalRoutingOpWarningModal");
                            return false;
                        }
                    }
                }
            } else if (parentSubStep.stepOrderSub < data.stepOrderSub) {
                // This is NOT the parent - validate that parent date <= current date
                if (parentSubStep.startDate) {
                    const parentStepTime = new Date(parentSubStep.startDate).getTime();
                    if (parentStepTime > currentStepTime) {
                        this.warningMessage = this.vari[0].VERIFY_ASSO_STEP_ORDER;
                        // TFS-2093935-JMW-0013.07: Focus to Start Date after modal closes
                        $('#generalRoutingOpWarningModal').one('hidden.bs.modal', () => {
                            this.setFocusToDateField(data, 'startDate');
                        });
                        showModal("#generalRoutingOpWarningModal");
                        return false;
                    }
                }
            }
        }

        return true;
    }

    /**
     * Find the parent substep (smallest/lowest substep) for the same step order
     * Example: If Step 10 has substeps 4, 5, 6 → Parent is 10.4
     * TFS-2093935-JMW-0013.06
     */
    findParentSubStep(stepOrder: number): any {
        // Get all sub-steps for the same step order
        const allSubSteps = this.opStepListGridData.filter(step =>
            step.stepOrder === stepOrder
        );

        // If no sub-steps found, return null
        if (!allSubSteps || allSubSteps.length === 0) {
            return null;
        }

        // Find the substep with the minimum stepOrderSub (parent)
        return allSubSteps.reduce((minSubStep, current) => {
            return (current.stepOrderSub < minSubStep.stepOrderSub) ? current : minSubStep;
        });
    }

    /**
     * Set focus to date field after validation error
     * TFS-2093935-JMW-0013.05, 0013.07, 0013.10
     */
    setFocusToDateField(data: any, fieldName: string): void {
        if (this.opStepGridListComponent) {
            const dataGrid = this.opStepGridListComponent.getGridInstance();
            const rowIndex = this.opStepListGridData.indexOf(data);
            if (rowIndex >= 0) {
                setTimeout(() => {
                    dataGrid.editCell(rowIndex, fieldName);
                }, 100);
            }
        }
    }

    saveStepRelation() {
        let success = false;
        // TFS-2093935-JMW-0013.04: Close active cell editor before validation
        if (this.opStepGridListComponent) {
            const dataGrid = this.opStepGridListComponent.getGridInstance();
            dataGrid.closeEditCell();
        }
        if (this.RowValidation(this.selectedStep, false)) {
            this.opRecordedEdited = false;
            this.opNewRecord = false;
            this.newRec = this.selectedStepIndex;
            this.domain.applyOrCancelShow = true;
            success = true;
        }
        return success;
    }

    rowCancelChanges() {
        if (this.opNewRecord == true) {
            this.opStepListGridData.splice(this.selectedStepIndex, 1);
            if (this.opStepListGridData.length > 0) {
                if (this.selectedStepIndex == 0) {
                    this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                } else {
                    this.selectedStepIndex--;
                    this.newRec = this.selectedStepIndex;
                    this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                }
                let dataGrid = this.opStepGridListComponent.getGridInstance();
                if (dataGrid) {
                    dataGrid.refresh();
                    dataGrid.selectRows(this.selectedStep, false);
                }
            } else {
                this.selectedStep = null;
                this.selectedStepIndex = -1;
            }
        } else {
            if (this.selectedStepCopy) {
                this.selectedStep = this.selectedStepCopy;
                this.opStepListGridData[this.selectedStepIndex] = this.selectedStepCopy;
            }
        }

        this.opRecordedEdited = false;
        this.opNewRecord = false;
        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.unlockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
        }
    }

    deleteStepRelation(confirm?) {
        if (confirm) {
            if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
                this.lockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
            }

            const isHostManaged = this.domain?.routingData?.routeCode?.hostManaged === 'T';

            // TFS-2093935-JMW-0005.22 & JMW-0007.09: Handle deletion based on row state
            if (this.selectedStep.transtat === 'A') {
                // TFS-2093935-JMW-0007.09: Host Steps from database must be marked as deleted
                if (this.selectedStep.fromHost === 'T' && this.selectedStep.grouteOperationStepsPk > 0) {
                    this.selectedStep.transtat = 'D';
                } else {
                    this.opStepListGridData.splice(this.selectedStepIndex, 1);
                }
            } else {
                // Row exists in database
                if (isHostManaged) {
                    // Host Managed: Mark as deleted to send deletion to outbound system
                    if (this.selectedStep.fromHost === 'T') {
                        $log.info('Continuing with deletion of Host Step - marking as deleted for outbound system', this.selectedStep);
                    } else {
                        $log.info('Marking existing row as deleted', this.selectedStep);
                    }
                    this.selectedStep.transtat = 'D';
                } else {
                    // Non-Host Managed: Remove from grid (will be deleted from database on Apply)
                    $log.info('Removing row from grid - non-Host Managed routing', this.selectedStep);
                    this.opStepListGridData.splice(this.selectedStepIndex, 1);
                }
            }

            // Refresh grid to update transtat column display
            let dataGrid = this.opStepGridListComponent.getGridInstance();
            if (dataGrid) {
                dataGrid.refresh();
            }

            // Update selection to next row
            if (this.opStepListGridData.length > 0) {
                let nextIndex = this.selectedStepIndex;

                if (nextIndex >= 0) {
                    this.selectedStepIndex = nextIndex;
                    this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                    this.newRec = this.selectedStepIndex;
                } else if (this.selectedStepIndex == 0 && this.opStepListGridData[0]) {
                    this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                } else if (this.selectedStepIndex > 0) {
                    this.selectedStepIndex--;
                    this.newRec = this.selectedStepIndex;
                    this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                }

                if (this.selectedStep) {
                    dataGrid.selectRows(this.selectedStep, false);
                }
                this.domain.applyOrCancelShow = true;
                // TFS-2093935-JMW-0005.24: Mark operation steps as modified for correct save behavior
                this.opStepsModified = true;
            } else {
                this.domain.applyOrCancelShow = true;
                this.selectedStep = null;
                // TFS-2093935-JMW-0005.24: Mark operation steps as modified for correct save behavior
                this.opStepsModified = true;
            }
        } else {
            // TFS-2093935-JMW-0007.05: Show specific prompt when deleting Host Step (fromHost='T')
            if (this.selectedStep && this.selectedStep.fromHost === 'T') {
                this.warningMessage = this.vari[0].DELETE_HOST_STEP_CONFIRM;
                $log.info('Showing Host Step deletion confirmation');
            } else {
                this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            }
            showModal("#yesNoDeleteWarningModal");
        }
    }

    applyRequest() {
        this.warningMessage = this.vari[0].APPLY_SESSION_CHANGES;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.applyStepRelation();
            }
        });
    }

    trueToT(obj) {
        obj.operationCode = obj.operationCode ? obj.operationCode.toUpperCase() :  obj.operationCode;
        obj.opControlManufacturing = obj.opControlManufacturing === true || obj.opControlManufacturing == 'T' ? 'T' : 'F';
        obj.opControlInspection = obj.opControlInspection === true || obj.opControlInspection == 'T' ? 'T' : 'F';
        obj.opControlOsp = obj.opControlOsp === true || obj.opControlOsp == 'T' ? 'T' : 'F';
        obj.reworkStep = obj.reworkStep === true || obj.reworkStep == 'T' ? 'T' : 'F';
        obj.fromHost = obj.fromHost === true || obj.fromHost == 'T' ? 'T' : 'F';
    }

    applyStepRelation() {
        // TFS-2093935-JMW-0005.19 & JMW-0007.07: Check if non-deleted operation steps exist
        // Costpoint and Oracle ERP require at least one Operation Step Relation record
        // EXCEPTION: For Host Managed routings, allow saving even if all steps are deleted
        // because deletions must be sent to the host system via outbound table
        let nonDeletedSteps = this.opStepListGridData ? this.opStepListGridData.filter(step => step.transtat !== 'D') : [];

        if (!nonDeletedSteps || nonDeletedSteps.length === 0) {
            
            this.warningMessage = this.vari[0].ROUTING_OPERATION_STEP_REQUIRED;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            $log.info('Preventing save - no non-deleted operation steps exist (non-Host-Managed routing)');
            return; // TFS-2093935-JMW-0005.20: Cancel save, stay on OpStep tab
        }

        var allowSave = true;
        for (var i = 0; i < this.opStepListGridData.length;i++) {
            if (!this.RowValidation(this.opStepListGridData[i], true)) {
                allowSave = false;
            }
            this.trueToT(this.opStepListGridData[i]);
        }

        if (allowSave == true) {
            // Convert boolean hostManaged to string format expected by database
            if (typeof this.domain.routingData.routeCode.hostManaged === 'boolean') {
                this.domain.routingData.routeCode.hostManaged = this.domain.routingData.routeCode.hostManaged ? 'T' : 'F';
            }

            this.oldRouteCode = lodash.cloneDeep(this.domain.routingData.routeCode);
            let routingPrevSn = this.domain.routingData.routeCode.grouteCodePk;

            // TFS-2093935-JMW-0005.24: Conditional save based on what was modified
            $log.info('TFS-2093935-JMW-0005.24: headerModified=' + this.headerModified + ', opStepsModified=' + this.opStepsModified);

            if (this.headerModified && this.opStepsModified) {
                // Scenario 1 & 4: Both header and operation steps modified
                // Two-phase save: Save header first (+1), then save operation steps (+1) → Audit Trail +2
                $log.info('TFS-2093935-JMW-0005.24: Both header and operation steps modified - Two-phase save (Audit Trail +2)');

                let headerParams = {
                    "businessUnit":   this.userData.businessUnit,
                    "isNew":          this.domain.newRecord,
                    "routeCode":      this.domain.routingData.routeCode,
                    "operationSteps": this.domain.routingData.operationSteps
                };

                this.angularDataService.saveUpdateRouting(headerParams).pipe(map(response => response.body ))
                    .subscribe(data => {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal("#generalRoutingOpWarningModal");
                        } else {
                            this.domain.routingData = data;
                            this.oldRouteCode = lodash.cloneDeep(data.routeCode);
                            this.applyOperationStepsAfterHeaderSave(routingPrevSn);
                        }
                    }, error => {
                        $log.error('Header save failed:', error);
                        this.warningMessage = this.vari[0].SAVE_FAILED || 'Header save failed';
                        showModal("#generalRoutingOpWarningModal");
                    });
            } else if (this.headerModified && !this.opStepsModified) {
                // Scenario 2: Only header modified
                // Single save: Save header with existing operation steps → Audit Trail +1
                $log.info('TFS-2093935-JMW-0005.24: Only header modified - Single save (Audit Trail +1)');

                let params = {
                    "businessUnit":   this.userData.businessUnit,
                    "isNew":          this.domain.newRecord,
                    "routeCode":      this.domain.routingData.routeCode,
                    "operationSteps": this.opStepListGridData
                };

                this.angularDataService.saveUpdateRouting(params).pipe(map(response => response.body ))
                    .subscribe(data => {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal("#generalRoutingOpWarningModal");
                        } else {
                            this.handleSuccessfulSave(data, routingPrevSn);
                        }
                    }, error => {
                        $log.error('Save failed:', error);
                        this.warningMessage = this.vari[0].SAVE_FAILED || 'Save failed';
                        showModal("#generalRoutingOpWarningModal");
                    });
            } else if (!this.headerModified && this.opStepsModified) {
                // Scenario 3: Only operation steps modified
                // Single save: Save existing header with modified operation steps → Audit Trail +1
                $log.info('TFS-2093935-JMW-0005.24: Only operation steps modified - Single save (Audit Trail +1)');

                let params = {
                    "businessUnit":   this.userData.businessUnit,
                    "isNew":          this.domain.newRecord,
                    "routeCode":      this.domain.routingData.routeCode,
                    "operationSteps": this.opStepListGridData
                };

                this.angularDataService.saveUpdateRouting(params).pipe(map(response => response.body ))
                    .subscribe(data => {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal("#generalRoutingOpWarningModal");
                        } else {
                            this.handleSuccessfulSave(data, routingPrevSn);
                        }
                    }, error => {
                        $log.error('Save failed:', error);
                        this.warningMessage = this.vari[0].SAVE_FAILED || 'Save failed';
                        showModal("#generalRoutingOpWarningModal");
                    });
            } else {
                // Neither modified - should not reach here, but save both as fallback
                $log.warn('TFS-2093935-JMW-0005.24: Neither header nor operation steps marked as modified - Fallback save');

                let params = {
                    "businessUnit":   this.userData.businessUnit,
                    "isNew":          this.domain.newRecord,
                    "routeCode":      this.domain.routingData.routeCode,
                    "operationSteps": this.opStepListGridData
                };

                this.angularDataService.saveUpdateRouting(params).pipe(map(response => response.body ))
                    .subscribe(data => {
                        if (data.message) {
                            this.warningMessage = this.getVariMessage(data.message);
                            showModal("#generalRoutingOpWarningModal");
                        } else {
                            this.handleSuccessfulSave(data, routingPrevSn);
                        }
                    });
            }
        }
    }

    /**
     * TFS-2093935-JMW-0005.24: Handle successful save (single-phase save)
     * This is called after a single save completes successfully
     * @param data - Response data from save
     * @param routingPrevSn - Previous routing serial number for subscription reset
     */
    handleSuccessfulSave(data: any, routingPrevSn: number) {
        this.domain.routingData = data;
        // Clone to prevent modifying domain.routingData.operationSteps directly
        this.opStepListGridData = lodash.cloneDeep(data.operationSteps);
        this.domain.newRecord = false;
        this.domain.recordEdited = false;

        for (let j = 0; j < this.opStepListGridData.length; j++) {
            if (this.selectedStep && this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                this.selectedStepIndex = j;
            }
        }
        this.domain.applyOrCancelShow = false;
        this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
        this.fillOpCodeDesc();
        this.openMassUpdate();
        this.resetRecordSubscription(routingPrevSn, this.domain.routingData.routeCode.grouteCodePk, this.notificationService, this.domain);

        // TFS-2093935-JMW-0005.24: Reset modification flags after successful save
        this.headerModified = false;
        this.opStepsModified = false;
        this.domain['headerModified'] = false;
        $log.info('TFS-2093935-JMW-0005.24: Save completed successfully, flags reset');
    }

    /**
     * TFS-2093935-JMW-0005.24: Apply operation steps after successful header save
     * This is called after the header has been saved successfully (two-phase save)
     * @param routingPrevSn - Previous routing serial number for subscription reset
     */
    applyOperationStepsAfterHeaderSave(routingPrevSn: number) {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "isNew":          false,
            "routeCode":      this.domain.routingData.routeCode,
            "operationSteps": this.opStepListGridData
        };

        $log.info('Applying operation steps with updated header');
        this.angularDataService.saveUpdateRouting(params).pipe(map(response => response.body ))
            .subscribe(data => {
                $log.info('Operation steps apply response:', data);
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    showModal("#generalRoutingOpWarningModal");
                } else {
                    this.domain.routingData = data;
                    // Clone to prevent modifying domain.routingData.operationSteps directly
                    this.opStepListGridData = lodash.cloneDeep(data.operationSteps);
                    this.domain.newRecord = false;
                    this.domain.recordEdited = false;

                    for (let j = 0; j < this.opStepListGridData.length; j++) {
                        if (this.selectedStep.stepOrder == this.opStepListGridData[j].stepOrder) {
                            this.selectedStepIndex = j;
                        }
                    }
                    this.domain.applyOrCancelShow = false;
                    this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
                    this.fillOpCodeDesc();
                    this.openMassUpdate();
                    this.resetRecordSubscription(routingPrevSn, this.domain.routingData.routeCode.grouteCodePk, this.notificationService, this.domain);

                    // TFS-2093935-JMW-0005.24: Reset modification flags after successful two-phase save
                    this.headerModified = false;
                    this.opStepsModified = false;
                    this.domain['headerModified'] = false;
                    $log.info('TFS-2093935-JMW-0005.24: Two-phase save completed successfully - header saved first, then operation steps, flags reset');
                }
            }, error => {
                $log.error('Operation steps apply failed:', error);
                this.warningMessage = this.vari[0].SAVE_FAILED || 'Operation steps apply failed';
                showModal("#generalRoutingOpWarningModal");
            });
    }

    modelClickYes() {
        //this.continueModel();
    }

    cancelRequest() {
        this.warningMessage = this.vari[0].CANCEL_SESSION_CHANGES;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.cancelStepRelation();
                if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
                    this.unlockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
                }
            }
        });
    }

    cancelStepRelation() {
        // TFS-2093935-JMW-0005.26: Cancel all Operation Step edits for the session
        // Reload operation steps from domain.routingData.operationSteps (restore to state before edits)
        $log.info('Canceling Operation Step edits');

        // Reload operation steps from domain to restore state before edits
        if (this.domain.routingData && this.domain.routingData.operationSteps) {
            this.opStepListGridData = lodash.cloneDeep(this.domain.routingData.operationSteps);
            // TFS-2093935-JMW-0007.01 & JMW-0007.02: Sync fromHost after restoring from domain (MUST be FIRST)
            this.syncFromHostWithHostManaged(this.opStepListGridData);
        } else {
            // No operation steps in domain, clear the grid
            this.opStepListGridData = [];
        }

        // Clear row edit state
        this.opRecordedEdited = false;
        this.opNewRecord = false;

        // TFS-2093935-JMW-0005.24: Reset modification flags when canceling
        this.headerModified = false;
        this.opStepsModified = false;
        this.domain['headerModified'] = false;
        $log.info('TFS-2093935-JMW-0005.24: Cancel - modification flags reset');

        // TFS-2093935-JMW-0005.26: If in initial Insert mode for a new Routing
        // Keep Apply button enabled and domain.recordEdited = true
        if (this.domain.newRecord) {
            // Initial Insert mode - keep Apply enabled, keep recordEdited = true
            $log.info('Initial Insert mode - keeping Apply enabled and recordEdited = true');
            this.domain.applyOrCancelShow = true;
            // domain.recordEdited stays true - user still has unsaved routing header changes
            // User stays on Operation Step Relation tab and can add operation steps
        } else {
             // NOT in initial Insert mode - disable Apply/Cancel after cancel
            $log.info('Existing routing - disabling Apply/Cancel after cancel');
            this.domain.applyOrCancelShow = false;
            // For existing routing, clear recordEdited since we restored from domain
            this.domain.recordEdited = false;
        }

        // Refresh the grid display
        if (this.opStepListGridData.length > 0) {
            this.selectedStepIndex = 0;
            this.selectedStep = this.opStepListGridData[this.selectedStepIndex];
            let dataGrid = this.opStepGridListComponent.getGridInstance();
            if (dataGrid) {
                dataGrid.refresh();
            }
        } else {
            this.selectedStep = null;
            this.selectedStepIndex = -1;
        }
    }

    getListGridConfigs () {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);

            var keys = e.component.getSelectedRowKeys();
            if ( keys.length == 0 && !self.newRec) {
                e.component.selectRowsByIndexes( [0] );
                self.selectedStepIndex = 0;
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
            } else {
                e.component.selectRowsByIndexes( [self.newRec] );
            }
            e.component.columnOption("alternateGrp", "visible", self.domain.routingData.routeCode.planNumber === 0);
            e.component.columnOption("alternateGrp", "showInColumnChooser", self.domain.routingData.routeCode.planNumber === 0);

            // TFS-2093935-JMW-0007.01 & JMW-0007.02: Sync fromHost with hostManaged on grid render
            // This ensures values are correct after navigation from Route tab
            self.syncFromHostWithHostManaged(self.opStepListGridData);

            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (self.opRecordedEdited == false) {
                self.selectedStepIndex = self.opStepListGridData.indexOf(e.selectedRowsData[0]);
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
            } else {
                e.component.selectRowsByIndexes( [self.selectedStepIndex] );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };

        gridConfig.onInitNewRow = ( e ) => {
            e.data.stepOrderSub = 1;
            e.data.routingNumber = this.domain.routingData.routeCode?.routeNumber;
            e.data.altOperation = "N";
            e.data.launchExternalType = !this.domain.alwEditRouteInspStepOnly ? "N" : "I";
            e.data.routingSequenceId = this.domain.routingData.routeCode.routingSequenceId;
            e.data.opControlInspection = 'F';
            e.data.opControlManufacturing = 'F';
            e.data.opControlOsp = 'F';
            // TFS-2093935-JMW-0007.01 & JMW-0007.02: Set fromHost to mirror hostManaged (always read-only)
            const isHostManaged = this.domain.routingData.routeCode.hostManaged === 'T';
            e.data.fromHost = isHostManaged ? 'T' : 'F';
            $log.info(`Setting fromHost='${e.data.fromHost}' for grid new row (hostManaged=${this.domain.routingData.routeCode.hostManaged})`);
            // TFS-2093935-JMW-0005.22: Mark new row as 'Add' (only for Host Managed)
            e.data.transtat = isHostManaged ? 'A' : null;

            // TFS-2093935-JMW-0007.04: Populate host fields when fromHost='T' (From Host selected)
            if (isHostManaged) {
                e.data.hostOrganization = this.domain.routingData.routeCode.hostOrganization;
                e.data.hostMrpType = this.domain.routingData.routeCode.hostMrpType;
                e.data.hostLastImportDate = dateToFrmtDate(new Date());
                $log.info(`Populated host fields for grid new row - hostOrganization='${e.data.hostOrganization}', hostMrpType='${e.data.hostMrpType}', hostLastImportDate='${e.data.hostLastImportDate}'`);
            }
        };

        gridConfig.onCellClick = ( e ) => {
            if (self.opRecordedEdited == false) {
                self.newRec = self.opStepListGridData.indexOf( e.data );
                e.component.selectRowsByIndexes( [self.newRec] );
            } else {
              //  e.cancel = true;
            }
            if (self.userData.consolidatedSecurityGroup.allowModifyAltOperation != 'T') {
                e.component.columnOption("altOperation", "allowEditing", false);
                e.component.columnOption("reworkType", "allowEditing", false);
                e.component.columnOption("priorityOverrideType", "allowEditing", false);
            } else {
                e.component.columnOption("altOperation", "allowEditing", true);
                e.component.columnOption("reworkType", "allowEditing", true);
                e.component.columnOption("priorityOverrideType", "allowEditing", true);
            }
        };

        gridConfig.onEditingStart = ( e ) => {
            $log.info( 'onEditingStart', e );

            //var keys = e.component.getSelectedRowKeys();

            // if ( keys.length != 0 ) {
            //     self.newRec = self.opStepListGridData.indexOf( e.data );
            //     e.component.selectRowsByIndexes( self.newRec );
            // }
            var index = self.opStepListGridData.indexOf( e.data );
            if ((self.opRecordedEdited == true && index != self.selectedStepIndex) || self.domain.screenIsViewOnly) {
                e.cancel = true;
            }
            let canEditStep = self.canEditOpStep(e.data);
            if(!canEditStep){
                e.cancel = true;
            }
        };
        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = ( columns, refreshColumnOnly ) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each( columns, function ( index, col ) {
                if ( col.dataField === 'launchExternalType' ) {
                    col.lookup = {
                        dataSource: [
                            { "key": 'N', "value": 'N' },
                            { "key": 'I', "value": 'I' },
                            { "key": 'S', "value": 'S' },
                            { "key": 'P', "value": 'P' }
                        ],
                        valueExpr: 'key',
                        displayExpr: 'value'
                    };
                }
                if ( col.dataField === 'altOperation' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'Y', "value": 'Y' },
                            { "key": 'N', "value": 'N' },
                        ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                }
                if ( col.dataField === 'deptCode' ) {

                }
                if ( col.dataField === 'workCenter' ) {

                }
            });
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data") {
                if (e.column.dataField === 'launchExternalType') {
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, false);
                }
                if (e.column.dataField === 'altOperation') {
                    let additionalCondition = self.domain.routingData.routeCode.planNumber === 0;
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, additionalCondition);
                }
                if (e.column.dataField === 'stepOrder') {
                    let additionalCondition = self.domain.routingData.routeCode.planNumber === 0 &&  e.data.alternateGrp;
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, additionalCondition);
                }
                if (e.column.dataField === 'stepOrderSub') {
                    let additionalCondition = self.domain.routingData.routeCode.planNumber === 0 &&  e.data.alternateGrp;
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, additionalCondition);
                }
                if (e.column.dataField === 'alternateGrp') {
                    let additionalCondition = (self.domain.routingData.routeCode.planNumber === 0 && e.data.altOperation !== 'Y') || self.domain.routingData.routeCode.planNumber !== 0;
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, additionalCondition);
                }
                if (e.column.dataField === 'stepOrderDesc') {
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, false);
                }
                if (e.column.dataField === 'reworkType') {
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, false);
                }
                if (e.column.dataField === 'operationHours') {
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, false);
                }
                if (e.column.dataField === 'priorityOverrideType') {
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, false);
                }
                if (e.column.dataField === 'routingSequenceId') {
                    this.checkAndAddReadOnlyToCellTemplate(e.cellElement, e.data, false);
                }
                // TFS-2093935-JMW-0007.01 & JMW-0007.02: fromHost is ALWAYS read-only
                if (e.column.dataField === 'fromHost') {
                    // Always apply readonly styling - fromHost always mirrors hostManaged (never editable)
                    e.cellElement.classList.add('readonly');
                }
                // TFS-2093935-JMW-0013.02: Add red border to Start Date cell
                if (e.column.dataField === 'startDate') {
                    $(e.cellElement).addClass('required-field2');
                }
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            $log.info( 'onEditorPreparing', e );

            if ( e.parentType == 'dataRow' ) {
                let canEditStep = self.canEditOpStep(e.row.data);
                if ( e.dataField == 'launchExternalType' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canEditStep;
                    let dropDownList: any[] = [];
                    if (!e.editorOptions.readOnly) {
                        if (self.domain.alwEditRouteInspStepOnly) {
                            dropDownList = [
                                { "key": 'I', "value": 'I' },
                                { "key": 'S', "value": 'S' }
                            ];
                        } else {
                            dropDownList = [
                                { "key": 'N', "value": 'N' },
                                { "key": 'I', "value": 'I' },
                                { "key": 'S', "value": 'S' },
                                { "key": 'P', "value": 'P' }
                            ];
                        }
                    } else {
                        dropDownList = [
                            { "key": 'N', "value": 'N' },
                            { "key": 'I', "value": 'I' },
                            { "key": 'S', "value": 'S' },
                            { "key": 'P', "value": 'P' }
                        ];
                    }

                    e.editorOptions.dataSource = dropDownList;
                    e.editorOptions.valueExpr = 'key';
                    e.editorOptions.displayExpr = 'value';
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.recordEdited();
                    };
                } else if ( e.dataField == 'deptCode' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canEditStep;
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep);
                        }
                        e.setValue(args.value.toUpperCase());
                        self.recordEdited();
                    };
                } else if ( e.dataField === 'operationHours' ) {
                    e.editorOptions.readOnly = !canEditStep;
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep);
                        }
                        e.setValue(args.value ? args.value : '');
                        e.row.data.operationHours = e.value;
                        self.recordEdited();
                    };
                    e.editorOptions.onKeyUp = function ( args ) {
                        let validValue = self.makeValidFloatingPointData(args.event.target.value, 6, 4);
                        args.event.target.value = validValue;
                        self.recordEdited();
                    };
                } else if ( e.dataField == 'workCenter' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canEditStep;
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep);
                        }
                        self.recordEdited();
                        e.row.data.workCenter = args.value.toUpperCase();
                        let params = {
                            "workCenter":   e.row.data.workCenter,
                            "businessUnit": self.userData.businessUnit
                        };
                        self.angularDataService.findWorkCenterList(params).pipe(map(response => response.body )).subscribe(data =>{
                            if (data.message) {
                                self.warningMessage = data.message;
                                showModal("#generalRoutingOpWarningModal");
                                //angular.element('#generalRoutingOpWarningModal').modal('show');
                            } else {
                                if (data.workCenterList && data.workCenterList.length > 0) {
                                    e.row.data.workCenterDesc = data.workCenterList[0].wcDesc;
                                } else {
                                    e.row.data.workCenterDesc = "";
                                }
                            }
                        });
                    };
                } else  {
                    e.editorOptions.onValueChanged = function ( args ) {
                        if (!self.opRecordedEdited) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep);
                        }
                        e.setValue(args.value);
                        self.recordEdited();
                    };

                    if (e.dataField == "altOperation") {
                        e.editorOptions.readOnly = (self.domain.routingData.routeCode.planNumber === 0 && !!e.row.data.alternateGrp) || !canEditStep;
                    } else if ( e.dataField == 'stepOrder' ) {
                        e.editorOptions.readOnly = (self.domain.routingData.routeCode.planNumber === 0 && !!e.row.data.alternateGrp) || !canEditStep;
                    } else if ( e.dataField == 'stepOrderSub' ) {
                        e.editorOptions.readOnly = (self.domain.routingData.routeCode.planNumber === 0 && !!e.row.data.alternateGrp) || !canEditStep;
                    } else if ( e.dataField == 'alternateGrp' ) {
                        e.editorOptions.readOnly = (self.domain.routingData.routeCode.planNumber === 0 && e.row.data.altOperation !== 'Y') || self.domain.routingData.routeCode.planNumber != 0 || !canEditStep;
                    } else if ( e.dataField == 'stepOrderDesc' ) {
                        e.editorOptions.readOnly = !canEditStep;
                    } else if (e.dataField == 'opControlInspection') {
                        e.editorOptions.disabled = !canEditStep;
                    } else if (e.dataField == 'opControlManufacturing') {
                        e.editorOptions.disabled = !canEditStep;
                    } else if (e.dataField == 'opControlOsp') {
                        e.editorOptions.disabled = !canEditStep;
                    } else if (e.dataField == 'reworkStep') {
                        e.editorOptions.disabled = !canEditStep;
                    } else if (e.dataField == 'reworkType') {
                        e.editorOptions.readOnly = !canEditStep;
                    } else if (e.dataField == 'operationHours') {
                        e.editorOptions.readOnly = !canEditStep;
                    } else if (e.dataField == 'priorityOverrideType') {
                        e.editorOptions.readOnly = !canEditStep;
                    } else if (e.dataField == 'routingSequenceId') {
                        e.editorOptions.readOnly = !canEditStep;
                    } else if (e.dataField == 'startDate') {
                        // TFS-2093935-JMW-0013.02: Add red border to Start Date field
                        e.editorElement.classList.add('required-field2');
                        e.editorOptions.readOnly = !canEditStep;
                    }
                }
            }
        };

        // TFS-2093935-JMW-0005.23: START - Handle From Host checkbox change
        let superOnEditorPreparing = gridConfig.onEditorPreparing;
        gridConfig.onEditorPreparing = ( e ) => {
            if (superOnEditorPreparing) {
                superOnEditorPreparing(e);
            }

            // TFS-2093935-JMW-0007.01 & JMW-0007.02: fromHost is ALWAYS read-only and mirrors hostManaged
            if (e.parentType == 'dataRow' && e.dataField == 'fromHost') {
                // Always disable checkbox - user cannot manually change fromHost
                e.editorOptions.disabled = true;

                // Force correct value based on hostManaged (defensive sync)
                const isHostManaged = self.domain.routingData.routeCode.hostManaged === 'T';
                const correctFromHostValue = isHostManaged ? 'T' : 'F';

                // Auto-correct if value doesn't match
                if (e.row.data.fromHost !== correctFromHostValue) {
                    $log.info(`Auto-correcting fromHost to '${correctFromHostValue}' (hostManaged=${self.domain.routingData.routeCode.hostManaged})`, e.row.data);
                    e.row.data.fromHost = correctFromHostValue;
                }

                // No value change handler needed (checkbox is disabled)
                e.editorOptions.onValueChanged = null;
            }
        };
        // TFS-2093935-JMW-0007.01 & JMW-0007.02: END - Handle From Host checkbox (always disabled)

        gridConfig.onRowUpdating = ( e ) => {
            if ( e.newData.operationCode ) {
                e.newData.operationCode = e.newData.operationCode ? e.newData.operationCode.toUpperCase() : null;
            }
            if ( e.newData.launchExternalType ) {
                e.newData.launchExternalType = e.newData.launchExternalType ? e.newData.launchExternalType.toUpperCase() : null;
            }
            if ( e.newData.deptCode ) {
                e.newData.deptCode = e.newData.deptCode ? e.newData.deptCode.toUpperCase() : null;
            }
            if ( e.newData.workCenter ) {
                e.newData.workCenter = e.newData.workCenter ? e.newData.workCenter.toUpperCase() : null;
            }
            if ( e.newData.reworkType ) {
                e.newData.reworkType = e.newData.reworkType ? e.newData.reworkType.toUpperCase() : null;
            }
            if ( e.newData.operationHours ) {
                e.newData.operationHours = e.newData.operationHours ? e.newData.operationHours.toUpperCase() : null;
            }
            if ( e.newData.altOperation ) {
                e.newData.altOperation = e.newData.altOperation ? e.newData.altOperation.toUpperCase() : null;
            }
            if ( e.newData.priorityOverrideType ) {
                e.newData.priorityOverrideType = e.newData.priorityOverrideType ? e.newData.priorityOverrideType.toUpperCase() : null;
            }
            if ( e.newData.routingSequenceId ) {
                e.newData.routingSequenceId = e.newData.routingSequenceId ? e.newData.routingSequenceId.toUpperCase() : null;
            }
        };

        gridConfig.onRowInserting = ( e ) => {
            if ( e.data.operationCode ) {
                e.data.operationCode = e.data.operationCode ? e.data.operationCode.toUpperCase() : null;
            }
            if ( e.data.launchExternalType ) {
                e.data.launchExternalType = e.data.launchExternalType ? e.data.launchExternalType.toUpperCase() : null;
            }
            if ( e.data.deptCode ) {
                e.data.deptCode = e.data.deptCode ? e.data.deptCode.toUpperCase() : null;
            }
            if ( e.data.workCenter ) {
                e.data.workCenter = e.data.workCenter ? e.data.workCenter.toUpperCase() : null;
            }
            if ( e.data.reworkType ) {
                e.data.reworkType = e.data.reworkType ? e.data.reworkType.toUpperCase() : null;
            }
            if ( e.data.operationHours ) {
                e.data.operationHours = e.data.operationHours ? e.data.operationHours.toUpperCase() : null;
            }
            if ( e.data.altOperation ) {
                e.data.altOperation = e.data.altOperation ? e.data.altOperation.toUpperCase() : null;
            }
            if ( e.data.priorityOverrideType ) {
                e.data.priorityOverrideType = e.data.priorityOverrideType ? e.data.priorityOverrideType.toUpperCase() : null;
            }
            if ( e.data.routingSequenceId ) {
                e.data.routingSequenceId = e.data.routingSequenceId ? e.data.routingSequenceId.toUpperCase() : null;
            }
        };
        gridConfig.stateStoring = this.opStepGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.opStepGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    checkAndAddReadOnlyToCellTemplate(container, data, additionalCondition) {
        if (!this.canEditOpStep(data) || additionalCondition) {
            container.classList.add('readonly');
        } else {
            container.classList.remove('readonly');
        }
    }

    getOperationCodes() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };

        this.angularDataService.getRoutingOpCodes(params).pipe(map(response => response.body ))
            .subscribe(data => {
                $log.info('routingList: ', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal("#generalRoutingOpWarningModal");
                } else {
                    this.operationCodes = data.operationList;
                    this.gridListConfig = this.getListGridConfigs();
                    this.fillOpCodeDesc();
                }
            });
    }

    getListGridColumns(lang : Map<string, string>) {
        let columns: Array<TipGridColumn> = [
            {
                "alignment":     'center',
                "dataField":     'stepOrder',
                "dataType":      'number',
                "caption":       lang["STEP_ORDER"],
                "allowEditing":  !this.domain.isRouteReadOnly,
                "editorOptions": positiveIntegerValidation
            },
            // TFS-2093935-JMW-0005.22: START - New in-memory Transtat column
            {
                "alignment":    'center',
                "dataField":    'transtat',
                "dataType":     'string',
                "caption":      lang["TRANSTAT"],
                "allowEditing": false,  // Read-only per requirement
                "width":        90,
                "cssClass":     'readonly',
                "calculateCellValue": function (data) {
                    // TFS-2093935-JMW-0005.22: Ensure uppercase alphanumeric
                    if (data.transtat === null || data.transtat === undefined || data.transtat === '') {
                        return '';
                    }
                    return data.transtat.toString().toUpperCase();
                }
            },
            // TFS-2093935-JMW-0005.22: END - New in-memory Transtat column
            {
                "alignment":    'center',
                "dataField":    'stepOrderDesc',
                "caption":      lang["STEP_ORDER_DESCRIPTION"],
                "allowEditing": !this.domain.isRouteReadOnly,
                "editCellTemplate": "stepOrderDescEditCellTemplate"
            },
            {
                "alignment":     'center',
                "dataField":     'stepOrderSub',
                "dataType":      'number',
                "caption":       lang["SUB_STEP_ORDER"],
                "allowEditing":  !this.domain.isRouteReadOnly,
                "editorOptions": positiveIntegerValidation
            },
            {
                "alignment":    'center',
                "dataField":    'operationCode',
                "caption":      lang["OPERATION_CODE"],
                "allowEditing": false,
                "cellTemplate": "operationCodeViewTemplate",
                "editCellTemplate": "operationCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'operationDesc',
                "caption":      lang["DESCRIPTION"],
                "allowEditing": false
            },
            {
                "alignment":    'center',
                "dataField":    'launchExternalType',
                "caption":      lang["OPERATION_METHOD"],
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang["INSPECTION"],
                "allowEditing":       !this.domain.isRouteReadOnly,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang["MANUFACTURING"],
                "allowEditing":       !this.domain.isRouteReadOnly,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang["OSP"],
                "allowEditing":       !this.domain.isRouteReadOnly,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
               "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
            },
            {
                "alignment":    'center',
                "dataField":    'deptCode',
                "caption":      lang["DEPARTMENT_CODE"],
                "allowEditing": !this.domain.isRouteReadOnly,
                "cellTemplate": "deptCodeViewTemplate",
                "editCellTemplate": "deptCodeEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'workCenter',
                "caption":      lang["WORK_CENTER"],
                "allowEditing": !this.domain.isRouteReadOnly,
                "cellTemplate": "workCenterViewTemplate",
                "editCellTemplate": "workCenterEditTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'workCenterDesc',
                "caption":      lang["WORK_CENTER_DESCRIPTION"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang["REWORK_STEP"],
                "allowEditing":       !this.domain.isRouteReadOnly,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment":    'center',
                "dataField":    'reworkType',
                "caption":      lang["REWORK_TYPE"],
                "editCellTemplate": "reworkTypeEditCellTemplate"
            },
            {
                "alignment":    'center',
                "dataField":    'operationHours',
                "caption":      lang["OPERATION_HOURS"],
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":    'center',
                "dataField":    'altOperation',
                "caption":      lang["ALTERNATE_OPERATION"],
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":    'center',
                "dataField":    'priorityOverrideType',
                "caption":      lang["PRIORITY_OVERRIDE_TYPE"],
                "editCellTemplate": "priorityOverrideTypeEditTemplate"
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
                // TFS-2093935-JMW-0007.01 & JMW-0007.02: Column must be editable for onEditorPreparing to fire
                // fromHost is ALWAYS disabled (read-only) and ALWAYS mirrors hostManaged checkbox
                // JMW-0007.02: hostManaged='T' → fromHost='T' (checked, read-only)
                // JMW-0007.01: hostManaged≠'T' → fromHost='F' (unchecked, read-only)
                "allowEditing": true,
                "setCellValue": function (rowData, value, currentRowData) {
                    let newValue = (value == true ? 'T' : 'F');
                    this.defaultSetCellValue(rowData, newValue, currentRowData);
                }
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
                "alignment":    'center',
                "dataField":    'routingSequenceId',
                "caption":      lang["ROUTE_SEQ_ID"],
                "allowEditing": !this.domain.isRouteReadOnly
            },
            {
                "alignment":     'center',
                "dataField":     'alternateGrp',
                "caption":       lang["ALTERNATE_GROUP"],
                "allowEditing":  !this.domain.isRouteReadOnly,
                "dataType":      'number',
                "editorOptions": {
                    "max": 9999999999,
                    "min": -9999999999
                }
            },
            {
                "alignment":    'center',
                "dataField":    'operator',
                "caption":      lang["OPERATOR"],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment":    'center',
                "dataField":    'goperationHistPk',
                "caption":      lang["PRIMARY_KEY_PK"],
                "allowEditing": false,
                "dataType":     'number'
            },
            {
                "alignment":    'center',
                "dataField":    'businessUnit',
                "allowEditing": false,
                "caption":      lang["BUSINESS_UNIT"]
            },
            {
                "alignment":    'center',
                "dataField":    'origBusinessUnit',
                "allowEditing": false,
                "caption":      lang["ORIGINATING_BUSINESS_UNIT"]
            },
            // TFS-2093935-JMW-0013.01, 0013.02: Start Date column with red asterisk
            {
                "alignment":    'center',
                "dataField":    'startDate',
                "dataType":     'date',
                "caption":      lang["START_DATE"],
                "allowEditing": !this.domain.isRouteReadOnly,
                "format":       'MM/dd/yyyy',
                "editorOptions": {
                    "type": 'date',
                    "displayFormat": 'MM/dd/yyyy'
                },
                "headerCellTemplate": (columnHeader, headerInfo) => {
                    columnHeader.append(`${lang["START_DATE"]} *`);
                    $(columnHeader).addClass("red-color");
                }
            },
            // TFS-2093935-JMW-0013.08: End Date column
            {
                "alignment":    'center',
                "dataField":    'endDate',
                "dataType":     'date',
                "caption":      lang["END_DATE"],
                "allowEditing": !this.domain.isRouteReadOnly,
                "format":       'MM/dd/yyyy',
                "editorOptions": {
                    "type": 'date',
                    "displayFormat": 'MM/dd/yyyy'
                }
            },
            {
                "alignment":    'center',
                "dataField":    'auditTrailRevision',
                "allowEditing": false,
                "caption":      lang["AUDIT_TRAIL_REVISION"]
            }
        ];
        return columns;
    }

    openMassUpdate() {
        this.massUpdateWorkOrderComponent.openMassUpdateWorkOrder(this, this.oldRouteCode, this.domain.routingData.routeCode?.auditTrailRevision, true);
    }

    openOperationFindForm(index) {
        //marker
        if (this.domain.active) {
            let datagrid = this.opStepGridListComponent.getGridInstance();
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            if (!this.canEditOpStep(this.gridKey)) {
                return;
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
            datagrid.selectRows(this.selectedStep, false);
           // this.findFormLoaded.operationFindForm = true;
             this.opFindFormParams= {
                "unsetAll":        true,
                "fixedPlanNumber": true,
                "planNumber":      0,
            };
            if (this.domain.alwEditRouteInspStepOnly) {
                this.opFindFormParams.launchExternalTypeList = this.domain.allowedOpMethods;
            }
            let self = this;
            this.operationFindFormComponent.loadComponent().then(element => element.showFindForm(false));

        }
    }

    selectOperationFind (rows) {
        // this.findFormLoaded.operationFindForm = false;
        if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
            if (!this.opRecordedEdited) {
                this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
            }
            this.gridKey.operationCode = rows[0].operationCode;
            this.gridKey.launchExternalType = rows[0].launchExternalType;
            this.gridKey.reworkStep = rows[0].reworkStep;
            this.gridKey.opControlInspection = rows[0].opControlInspection;
            this.gridKey.opControlManufacturing = rows[0].opControlManufacturing;
            this.gridKey.opControlOsp = rows[0].opControlOsp;
            this.gridKey.operationDesc = rows[0].operationDesc;
            this.gridKey.businessUnit = this.userData.businessUnit;
            this.gridKey.opcodeRevision = rows[0].revision;
            this.gridKey.goperationHistPk = rows[0].goperationHistPk;
            this.recordEdited();
            this.gridKey.origBusinessUnit = rows[0].businessUnit;
        }
    }

    fillRowOpCodeDesc (row, onlyDescription?) {
        for (let j = 0; j < this.operationCodes.length ; j++) {
            if (row.operationCode == this.operationCodes[j].operationCode && row.origBusinessUnit == this.operationCodes[j].businessUnit) {
                row.operationDesc = this.operationCodes[j].operationDesc;
                if (!onlyDescription) {
                    row.launchExternalType = this.operationCodes[j].launchExternalType;
                    row.reworkStep = this.operationCodes[j].reworkStep;
                    row.opControlInspection = this.operationCodes[j].opControlInspection;
                    row.opControlManufacturing = this.operationCodes[j].opControlManufacturing;
                    row.opControlOsp = this.operationCodes[j].opControlOsp;
                    row.businessUnit = this.operationCodes[j].businessUnit;
                    row.goperationHistPk = this.operationCodes[j].goperationHistPk;
                }
                break;
            }
        }
    }

    fillOpCodeDesc() {
        if (this.opStepListGridData) {
            for (let i = 0; i < this.opStepListGridData.length ; i++) {
                this.fillRowOpCodeDesc(this.opStepListGridData[i], true);
            }
        }
    }

    workCenterFind(index) {
        if (this.domain.active) {
            let datagrid = this.opStepGridListComponent.getGridInstance();
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            if (!this.canEditOpStep(this.gridKey)) {
                return;
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
            datagrid.selectRows(this.selectedStep, false);
            this.workCenterFindFormComponent.loadComponent().then(element => element.showFindForm());
        }
    }

    workCenterFindFormGridClickOK(data:any[]) {
        if (data.length > 0 && data[0].workCenter) {
            if (!this.opRecordedEdited) {
                this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
            }
            this.gridKey.workCenter = data[0].workCenter;
            this.recordEdited();
        }
    }

    openDepartmentFind(index) {
        if (this.domain.active) {
            let datagrid = this.opStepGridListComponent.getGridInstance();
            this.gridKey = datagrid.getKeyByRowIndex(index);
            if (this.opRecordedEdited) {
                if (this.selectedStep !== this.gridKey) {
                    return;
                }
            }
            if (!this.canEditOpStep(this.gridKey)) {
                return;
            }
            this.selectedStepIndex = this.opStepListGridData.indexOf(this.gridKey);
            this.selectedStep = this.gridKey;
            datagrid.selectRows(this.selectedStep, false);
            this.departmentFindFormComponent.loadComponent().then(element => element.showFindForm());

        }
    }

    departmentFindFormGridClickOK(rows) {
        if (rows != null && rows.length > 0) {
            if (!this.opRecordedEdited) {
                this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
            }
            this.gridKey.deptCode = rows[0].deptCode;
            this.recordEdited();
        }
    }

    cleanup(eventType?: CleanUpEvents, transitionInfo?: StateTransitionInfo) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", transitionInfo.goingToState);
                // TFS-2093935-JMW-0012.05: Only block navigation if actively editing OR if operation steps were modified
                // Allow navigation after copy routing (applyOrCancelShow=true but opStepsModified=false)
                if ((this.opRecordedEdited || (this.domain.applyOrCancelShow && this.opStepsModified)) && transitionInfo.goingToState != transitionInfo.leavingState) {
                    this.messageDialogBoxService.show('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK);
                    doLogout = false;
                }
                if(transitionInfo.goingToState != transitionInfo.leavingState && this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
                    this.unsubscribeRecord(this.domain.routingData.routeCode.grouteCodePk,this.notificationService , this.domain);
                }
                break;
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                $log.info("unloadHandler");
                doLogout = false;
                if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
                    if (this.domain.lockedSn > 0) {
                        this.unlockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
                    }
                    this.unsubscribeRecord(this.domain.routingData.routeCode.grouteCodePk,this.notificationService , this.domain);
                }
                break;
        }
        return doLogout;
    }

    gapInAlternateGroupExists(currentPos, limit) {
        return (currentPos > 0 && currentPos + 1 < limit
            && this.opStepListGridData[currentPos + 1].alternateGrp && this.opStepListGridData[currentPos - 1].alternateGrp
            && this.opStepListGridData[currentPos].alternateGrp !== this.opStepListGridData[currentPos + 1].alternateGrp
            && this.opStepListGridData[currentPos - 1].alternateGrp === this.opStepListGridData[currentPos + 1].alternateGrp);
    }

    existAlternateGroupWithoutSeq(currentPos, limit) {
        if ((currentPos - 1) >= 0 &&
            (this.opStepListGridData[currentPos - 1].alternateGrp) != this.opStepListGridData[currentPos].alternateGrp) {
            for (let index = currentPos - 2 ; index >= 0; index--) {
                if (this.opStepListGridData[index].alternateGrp
                    && this.opStepListGridData[index].alternateGrp == this.opStepListGridData[currentPos].alternateGrp) {
                    return true;
                }
            }
        }

        if ((currentPos + 1) < limit &&
            (this.opStepListGridData[currentPos + 1].alternateGrp) != this.opStepListGridData[currentPos].alternateGrp) {
            for (let index = currentPos + 2 ; index < limit; index++) {
                if (this.opStepListGridData[index].alternateGrp
                    && this.opStepListGridData[index].alternateGrp == this.opStepListGridData[currentPos].alternateGrp) {
                    return true;
                }
            }
        }
    }

    opStepListValid(data, applyingStepList) {
        let isValid = true;
        let errorMessage = applyingStepList ?
            'APPLYING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE'
            :
            this.opNewRecord ? 'INSERTION_OP_STEP_ALT_GRP_BREAKS_SEQUENCE' : 'EDITING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE';

        let currentPos = this.opStepListGridData
            .findIndex(row => row.stepOrder === data.stepOrder
                                        && row.stepOrderSub === data.stepOrderSub && row.businessUnit === data.businessUnit);

        if (this.gapInAlternateGroupExists(currentPos, this.opStepListGridData.length)) {
            isValid = false;
            this.messageDialogBoxService.show(this.getVariMessage(errorMessage).replace("%1%", data.alternateGrp),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
               // focusGridCell(this.gridListContainer, currentPos, 'alternateGrp');
            });
        } else if (this.existAlternateGroupWithoutSeq(currentPos, this.opStepListGridData.length)) {
            isValid = false;
            errorMessage = 'APPLYING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE';
            this.messageDialogBoxService.show(this.getVariMessage(errorMessage).replace("%1%", data.alternateGrp),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
               // focusGridCell(this.gridListContainer, currentPos, 'alternateGrp');
            });
        }
        return isValid;
    }

    onTemplateNameValueChangedOperationCode(e: ValueChangedEvent, options: ColumnEditCellTemplateData){
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.data.operationCode = e.value ? e.value.toUpperCase() : '';
        this.fillRowOpCodeDesc(options.data);
        this.recordEdited();
    }

    onTemplateNameValueChangedDeptCode(e: ValueChangedEvent, options: ColumnEditCellTemplateData){
        if (!this.opRecordedEdited) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.data.deptCode = e.value ? e.value.toUpperCase() : '';
        this.recordEdited();
    }

    onTemplateNameValueChangedWorkCenter(e: ValueChangedEvent, options: ColumnEditCellTemplateData){
        if (!this.opRecordedEdited) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.data.workCenter = e.value ? e.value.toUpperCase() : '';
        this.recordEdited();
    }

    onTemplateNameValueChangedStepOrder(e: ValueChangedEvent, options: ColumnEditCellTemplateData){
        if (!this.opRecordedEdited) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        options.setValue(e.value ? e.value : '');
        options.data.stepOrderDesc = e.value ? e.value : '';
        this.recordEdited();
    }

    onTemplateNameValueChangedReworkType(e: ValueChangedEvent){
        if (!this.opRecordedEdited) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        this.selectedStep.reworkType = e.value ? e.value.toUpperCase(): '';
        this.recordEdited();
    }

    onTemplateNameValueChangedPriorityOverrideType(e: ValueChangedEvent){
        if (!this.opRecordedEdited) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep);
        }
        this.selectedStep.priorityOverrideType = e.value ? e.value.toUpperCase() : '';
        this.recordEdited();
    }

    recordEdited(): void {
        this.opRecordedEdited = true;

        // TFS-2093935-JMW-0005.24: Mark operation steps as modified for correct save behavior
        this.opStepsModified = true;

        // TFS-2093935-JMW-0005.22 & JMW-0005.23: Set transtat based on row state
        // Only set transtat if routing is Host Managed
        const isHostManaged = this.domain?.routingData?.routeCode?.hostManaged === 'T';

        if (this.selectedStep && isHostManaged) {
            // Rule 1: If already 'A' (newly added) or 'D' (deleted), don't change
            if (this.selectedStep.transtat !== 'A' && this.selectedStep.transtat !== 'D') {
                // TFS-2093935-JMW-0007.11: If fromHost='T' and transtat is NULL, set to 'U' (Update)
                if ((this.selectedStep.fromHost === 'T' || this.selectedStep.fromHost === true) &&
                    (this.selectedStep.transtat === null || this.selectedStep.transtat === undefined)) {
                    this.selectedStep.transtat = 'U';
                    $log.info('Set transtat=U for From Host row on edit', this.selectedStep);
                }
                // Rule 3 (JMW-0005.22): Otherwise, set to 'U' (update)
                else if (this.selectedStep.transtat !== 'A') {
                    this.selectedStep.transtat = 'U';
                    $log.info('Set transtat=U for edited row', this.selectedStep);
                }
            }
        }

        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.lockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
        }
    }
}

