// LINT_TAG 7107D80B3466CB12321C31DAD2625209F31220ADCB7B78ED3EC0479A67B4A4E6
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from '../../../../common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { showModal } from '../../../../utils/htmlComponentUtils';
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

@Component({
    selector: 'md-routing-op-step',
    templateUrl: './mdRoutingOpStep.html',
})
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

    constructor(mdRoutingOpStepService : MdRoutingOpStepService, mdRoutingDomain: MdRoutingDomain, uiRouter: UIRouter, tipSharedService: TipSharedService, angularDataService: AngularDataService, mdRoutingComponent: MdRoutingComponent, public notificationService: NotificationService){
        super("mdRoutingOpStep", angularDataService, uiRouter, mdRoutingDomain,  tipSharedService);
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
            this.opStepListGridData = this.domain.routingData.operationSteps;
            // TFS-2093935-JMW-0005.22 & JMW-0005.23: Initialize transtat for loaded rows
            this.initializeTranstat(this.opStepListGridData);
            this.fillOpCodeDesc();
        }
        this.domain.applyOrCancelShow = false;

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
            self.opStepListGridData = self.domain.routingData.operationSteps;
            // TFS-2093935-JMW-0005.22 & JMW-0005.23: Initialize transtat when routing changes
            self.initializeTranstat(self.opStepListGridData);
            self.fillOpCodeDesc();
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
            self.opStepListGridData = self.domain.routingData.operationSteps;
            // TFS-2093935-JMW-0005.22 & JMW-0005.23: Initialize transtat on record refresh
            self.initializeTranstat(self.opStepListGridData);
            self.fillOpCodeDesc();
            //this.tipSharedService.uiRouter.stateService.go(this.tipSharedService.stateInfoService.getCurrentState(), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
        });

        // TFS-2093935-JMW-0005.19: Handle Save button click when on Operation Step Relation tab
        // Check if non-deleted operation steps exist and show PREVENT-UM-0001 warning if none
        this.subscribeToEventQueueService(this.domain, 'ROUTING_SAVE', () => {
            $log.info('TFS-2093935-JMW-0005.19: Save button clicked on Operation Step Relation tab');

            // Check if non-deleted operation steps exist
            let nonDeletedSteps = self.opStepListGridData ? self.opStepListGridData.filter(step => step.transtat !== 'D') : [];
            if (!nonDeletedSteps || nonDeletedSteps.length === 0) {
                self.warningMessage = self.vari[0].PREVENT_UM_0001;
                self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                $log.info('TFS-2093935-JMW-0005.19: PREVENT-UM-0001 warning shown - no non-deleted operation steps exist');
            } else {
                // Operation steps exist, trigger apply
                $log.info('TFS-2093935-JMW-0005.19: Operation steps exist, triggering apply');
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
     * TFS-2093935-JMW-0005.22 & JMW-0005.23: Initialize transtat property for operation steps
     * Sets transtat to null for existing rows, or 'A' for rows with fromHost='T'
     * @param rows - Array of operation step objects
     */
    initializeTranstat(rows: any[]) {
        if (!rows || !Array.isArray(rows)) {
            return;
        }

        rows.forEach(row => {
            // Initialize transtat if not already set
            if (row.transtat === undefined) {
                row.transtat = null;
            }

            // TFS-2093935-JMW-0005.23: Set transtat='A' when From Host is 'T' and transtat is NULL
            if ((row.fromHost === 'T' || row.fromHost === true) &&
                (row.transtat === null || row.transtat === undefined)) {
                row.transtat = 'A';
                $log.info('TFS-2093935-JMW-0005.23: Set transtat=A for From Host row', row);
            }
        });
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
            this.recordEdited();
            this.opNewRecord = true;
            //gridAddRow(this.gridListContainer);
            let params = {
                "stepOrderSub":           1,
                "routeNumber":            self.domain.routingData.routeCode.routeNumber,
                "altOperation":           "N",
                "launchExternalType":     !self.domain.alwEditRouteInspStepOnly ? "N" : "I",
                "routingSequenceId":      self.domain.routingData.routeCode.routingSequenceId,
                "opControlInspection":    'F',
                "opControlManufacturing": 'F',
                "opControlOsp":           'F',
                "fromHost":               'F',
                "reworkStep":             'F',
                "operationCode":          "",
                "planNumber":             0,
                "planRevision":           0,
                "operator":               "",
                // TFS-2093935-JMW-0013.03: Date effectiveness fields
                "startDate":              new Date(),  // Default to current date
                "endDate":                null,         // Optional field
                // TFS-2093935-JMW-0005.22: Mark new row as 'Add'
                "transtat":               'A'
            };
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
            this.warningMessage = this.vari[0].PREVENT_UM_0002;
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
                this.warningMessage = this.vari[0].PREVENT_UM_0004;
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
                            this.warningMessage = this.vari[0].PREVENT_UM_0003_DATE;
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
                        this.warningMessage = this.vari[0].PREVENT_UM_0003_DATE;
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
                dataGrid.selectRows(this.selectedStep, false );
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
            this.lockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);

            // TFS-2093935-JMW-0005.22: Handle deletion based on row state
            if (this.selectedStep.transtat === 'A') {
                // Row was just added in this session (not yet saved to database)
                // Remove it completely from the array - no need to track
                $log.info('TFS-2093935-JMW-0005.22: Removing unsaved added row', this.selectedStep);
                this.opStepListGridData.splice(this.selectedStepIndex, 1);
            } else {
                // Row exists in database - mark as deleted instead of removing
                // This allows Apply function to send deletion to outbound system
                $log.info('TFS-2093935-JMW-0005.22: Marking existing row as deleted', this.selectedStep);
                this.selectedStep.transtat = 'D';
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
            } else {
                this.domain.applyOrCancelShow = true;
                this.selectedStep = null;
            }
        } else {
            this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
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
        // TFS-2093935-JMW-0005.19: Check if non-deleted operation steps exist
        // Costpoint and Oracle ERP require at least one Operation Step Relation record
        // Filter out deleted rows (transtat='D') to get count of valid operation steps
        let nonDeletedSteps = this.opStepListGridData ? this.opStepListGridData.filter(step => step.transtat !== 'D') : [];
        if (!nonDeletedSteps || nonDeletedSteps.length === 0) {
            this.warningMessage = this.vari[0].PREVENT_UM_0001;
            this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            $log.info('TFS-2093935-JMW-0005.19: Preventing save - no non-deleted operation steps exist');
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
            // TFS-2093935-JMW-0005.24: START - Save Header first, then operation steps
            // Step 1: Save the header (routeCode) first
            let headerParams = {
                "businessUnit":   this.userData.businessUnit,
                "isNew":          this.domain.newRecord,
                "routeCode":      this.domain.routingData.routeCode,
                "operationSteps": this.domain.routingData.operationSteps // Send existing operation steps with header
            };

            this.oldRouteCode = lodash.cloneDeep(this.domain.routingData.routeCode);
            let routingPrevSn = this.domain.routingData.routeCode.grouteCodePk;

            $log.info('TFS-2093935-JMW-0005.24: Step 1 - Saving header first');
            this.angularDataService.saveUpdateRouting(headerParams).pipe(map(response => response.body ))
                .subscribe(data => {
                    $log.info('TFS-2093935-JMW-0005.24: Header save response:', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal("#generalRoutingOpWarningModal");
                    } else {
                        // Header saved successfully, now save operation steps
                        this.domain.routingData = data;

                        // TFS-2093935-JMW-0005.24: Update oldRouteCode with saved header data
                        // This is needed for mass update and to prevent null pointer errors
                        this.oldRouteCode = lodash.cloneDeep(data.routeCode);

                        // Step 2: After successful header save, apply operation steps
                        $log.info('TFS-2093935-JMW-0005.24: Step 2 - Header saved successfully, now applying operation steps');
                        this.applyOperationStepsAfterHeaderSave(routingPrevSn);
                    }
                }, error => {
                    $log.error('TFS-2093935-JMW-0005.24: Header save failed:', error);
                    this.warningMessage = this.vari[0].SAVE_FAILED || 'Header save failed';
                    showModal("#generalRoutingOpWarningModal");
                });
            // TFS-2093935-JMW-0005.24: END - Save Header first, then operation steps
        }
    }

    /**
     * TFS-2093935-JMW-0005.24: Apply operation steps after successful header save
     * This is called after the header has been saved successfully
     * @param routingPrevSn - Previous routing serial number for subscription reset
     */
    applyOperationStepsAfterHeaderSave(routingPrevSn: number) {
        let params = {
            "businessUnit":   this.userData.businessUnit,
            "isNew":          false,
            "routeCode":      this.domain.routingData.routeCode,
            "operationSteps": this.opStepListGridData
        };

        $log.info('TFS-2093935-JMW-0005.24: Applying operation steps with updated header');
        this.angularDataService.saveUpdateRouting(params).pipe(map(response => response.body ))
            .subscribe(data => {
                $log.info('TFS-2093935-JMW-0005.24: Operation steps apply response:', data);
                if (data.message) {
                    this.warningMessage = data.message;
                    showModal("#generalRoutingOpWarningModal");
                } else {
                    this.domain.routingData = data;
                    this.opStepListGridData = data.operationSteps;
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
                    $log.info('TFS-2093935-JMW-0005.24: Apply completed successfully - header saved first, then operation steps');
                }
            }, error => {
                $log.error('TFS-2093935-JMW-0005.24: Operation steps apply failed:', error);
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
        $log.info('TFS-2093935-JMW-0005.26: Canceling Operation Step edits');

        // Reload operation steps from domain to restore state before edits
        if (this.domain.routingData && this.domain.routingData.operationSteps) {
            this.opStepListGridData = lodash.cloneDeep(this.domain.routingData.operationSteps);
            // Re-initialize transtat for operation steps
            this.initializeTranstat(this.opStepListGridData);
        } else {
            // No operation steps in domain, clear the grid
            this.opStepListGridData = [];
        }

        // Clear row edit state
        this.opRecordedEdited = false;

        // TFS-2093935-JMW-0005.26: If in initial Insert mode for a new Routing
        // Keep Apply button enabled and domain.recordEdited = true
        if (this.domain.newRecord) {
            // Initial Insert mode - keep Apply enabled, keep recordEdited = true
            $log.info('TFS-2093935-JMW-0005.26: Initial Insert mode - keeping Apply enabled and recordEdited = true');
            this.domain.applyOrCancelShow = true;
            // domain.recordEdited stays true - user still has unsaved routing header changes
            // User stays on Operation Step Relation tab and can add operation steps
        } else {
            // NOT in initial Insert mode - keep Apply enabled for existing routing
            $log.info('TFS-2093935-JMW-0005.26: Existing routing - keeping Apply enabled');
            this.domain.applyOrCancelShow = true;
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
            e.data.fromHost = 'F';
            // TFS-2093935-JMW-0005.22: Mark new row as 'Add'
            e.data.transtat = 'A';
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

            // TFS-2093935-JMW-0005.23: Handle fromHost checkbox
            if (e.parentType == 'dataRow' && e.dataField == 'fromHost') {
                let originalOnValueChanged = e.editorOptions.onValueChanged;
                e.editorOptions.onValueChanged = function ( args ) {
                    // Call original handler first if it exists
                    if (originalOnValueChanged) {
                        originalOnValueChanged(args);
                    }

                    // Convert to 'T' or 'F'
                    let newFromHostValue = args.value === true || args.value == 'T' ? 'T' : 'F';
                    e.row.data.fromHost = newFromHostValue;

                    // TFS-2093935-JMW-0005.23: If fromHost is set to 'T' and transtat is NULL, set transtat to 'A'
                    if (newFromHostValue === 'T' &&
                        (e.row.data.transtat === null || e.row.data.transtat === undefined)) {
                        e.row.data.transtat = 'A';
                        $log.info('TFS-2093935-JMW-0005.23: Set transtat=A when fromHost changed to T', e.row.data);
                    }
                };
            }
        };
        // TFS-2093935-JMW-0005.23: END - Handle From Host checkbox change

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
                if ((this.opRecordedEdited || this.domain.applyOrCancelShow) && transitionInfo.goingToState != transitionInfo.leavingState) {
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

        // TFS-2093935-JMW-0005.22 & JMW-0005.23: Set transtat based on row state
        if (this.selectedStep) {
            // Rule 1: If already 'A' (newly added) or 'D' (deleted), don't change
            if (this.selectedStep.transtat !== 'A' && this.selectedStep.transtat !== 'D') {
                // Rule 2 (JMW-0005.23): If fromHost='T' and transtat is NULL, set to 'A'
                if ((this.selectedStep.fromHost === 'T' || this.selectedStep.fromHost === true) &&
                    (this.selectedStep.transtat === null || this.selectedStep.transtat === undefined)) {
                    this.selectedStep.transtat = 'A';
                    $log.info('TFS-2093935-JMW-0005.23: Set transtat=A for From Host row on edit', this.selectedStep);
                }
                // Rule 3 (JMW-0005.22): Otherwise, set to 'U' (update)
                else if (this.selectedStep.transtat !== 'A') {
                    this.selectedStep.transtat = 'U';
                    $log.info('TFS-2093935-JMW-0005.22: Set transtat=U for edited row', this.selectedStep);
                }
            }
        }

        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.lockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
        }
    }
}


