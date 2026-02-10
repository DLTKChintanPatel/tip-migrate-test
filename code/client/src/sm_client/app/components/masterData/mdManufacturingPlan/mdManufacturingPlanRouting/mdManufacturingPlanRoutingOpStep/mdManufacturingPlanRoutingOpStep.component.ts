'use strict';
import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, ViewChild, signal, viewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';// MIGRATION: UI-Router removed, using NavigationService
import { Router } from '@angular/router';
import { NavigationService } from '../../../../../services/navigation.service';
import * as lodash from 'lodash';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../../baseComponent.controller';
import { MdManufacturingPlanDomain } from '../../mdManufacturingPlan.domain';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import MessageDialogBoxService from '../../../../messageDialogBox/messageDialogBox.service';
import { showModal } from '../../../../../utils/htmlComponentUtils';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { MdManufacturingPlanRoutingOpStepService } from './mdManufacturingPlanRoutingOpStep.service';
import { GRouteOperationSteps } from 'src/sm_client/app/common/dataservice/domain/gRouteOperationSteps.model';
import { MdManufacturingPlanRoutingComponent } from '../mdManufacturingPlanRouting.component';
import { isNullOrEmptyString, objectIsEmpty } from 'src/sm_client/app/utils/objectUtils';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { DepartmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { MdManufacturingPlanRoutingDomain } from '../mdManufacturingPlanRouting.domain';
import { NotificationService } from 'src/sm_client/app/common/notification/notification.service';
import { MdManufacturingPlanRoutingCommonController } from '../MdManufacturingPlanRoutingCommonController.controller';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
@Component({
	selector: 'md-manufacturing-plan-routing-op-step',
    templateUrl: './mdManufacturingPlanRoutingOpStep.html',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        OperationFindFormComponent,
        WorkCenterFindFormComponent,
        DepartmentFindFormComponent,
        DxTextBoxModule
    ],})
export class MdManufacturingPlanRoutingOpStepComponent extends MdManufacturingPlanRoutingCommonController implements OnInit, OnDestroy{
    mdManufacturingPlanRoutingOpStepService: MdManufacturingPlanRoutingOpStepService;
    operationCodes: any[];
    opStepListGridData = signal<GRouteOperationSteps[]>([]);
    findFormLoaded: any;
    readonly gridListContainer = signal<string>('mfgRoutingStepGridListContainer');
    readonly opStepListGenericName = signal<string>('mfgRoutingStepGridListGenericName');
    domain:MdManufacturingPlanDomain;
    opRecordedEdited = signal<boolean>(false);
    recordEdited = signal<boolean>(false);
    opNewRecord = signal<boolean>(false);
    newRec: number;
    isCommaneOperation = signal<boolean>(false);
    dataWithCommaneOperation: any;
    alternateGrpPopulating = signal<boolean>(false);
    selectedStepIndex = signal<number>(0);
    selectedStep = signal<any>({});
    mfgRoutingDomain: MdManufacturingPlanRoutingDomain;

    opStepListGridHelper: GridHelper;
    opStepListGridComponent = viewChild.required<GridComponent>('opStepListGridComponent');
    workCenterFindFormComponent = viewChild<WorkCenterFindFormComponent>(WorkCenterFindFormComponent);
    departmentFindFormComponent = viewChild<DepartmentFindFormComponent>(DepartmentFindFormComponent);
    messageDialogBoxService: MessageDialogBoxService;
    gridListConfig = signal<any>(null);
    selectedStepCopy: any;
    angularDataService: any;
    mdManufactruingPlanRoutingComponent: MdManufacturingPlanRoutingComponent;
    gridKey: GRouteOperationSteps;
    additionalCondition = signal<boolean>(false);
    name: string;
    lookUpParams: any = {};
    planAccessType: string;
    operationFindFormRef = viewChild(OperationFindFormComponent);
    operationFindFormComponent = new LazyLoadedChildHelper<OperationFindFormComponent>();

    constructor(mdManufacturingPlanRoutingOpStepService : MdManufacturingPlanRoutingOpStepService, angularDataService : AngularDataService, mdManufacturingPlanDomain: MdManufacturingPlanDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mdManufactruingPlanRoutingComponent: MdManufacturingPlanRoutingComponent, mfgRoutingDomain: MdManufacturingPlanRoutingDomain, public notificationService: NotificationService, protected router: Router) {
        super("MdManufacturingPlanRoutingOpStep", angularDataService, navigationService, mdManufacturingPlanDomain,  tipSharedService, mfgRoutingDomain, router);
        this.mdManufacturingPlanRoutingOpStepService = mdManufacturingPlanRoutingOpStepService;
        this.domain = mdManufacturingPlanDomain;
        this.mfgRoutingDomain = mfgRoutingDomain;
        this.operationCodes = [];
        this.findFormLoaded = {};
        this.name = "MdManufacturingPlanRoutingOpStep";
        if (this.domain.routingData && this.domain.routingData.operationSteps) {
            this.opStepListGridData.set(this.domain.routingData.operationSteps);
        }
        this.domain.recordEdited.set(false);
        this.newRec = 0;
        this.dataWithCommaneOperation = null;
        this.navigationService = navigationService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.mdManufactruingPlanRoutingComponent = mdManufactruingPlanRoutingComponent;
        var self = this;
        this.domain.routeScreenReadOnly.set(false);
        this.planAccessType = this.userData.menuAccessMap.SFEfrmManufacturingPlan822 ? this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType : "N";

        // Fix Bug #2319898: Check SFE Routing permission instead of MD Routing permission
        if ( this.userData.menuAccessMap.SFEfrmGRouting827?.accessType == "V" || !this.userData.menuAccessMap.SFEfrmGRouting827 ||
                !this.domain.ifMfgPlanLatest() || this.planAccessType != 'E') {
            this.domain.routeScreenReadOnly.set(true);
        }
        if (!objectIsEmpty(this.domain.currentSelectedRecord)) {
            this.domain.routeScreenReadOnly.set(this.domain.routeScreenReadOnly() || this.domain.currentSelectedRecord.planApprovalStatus != "NEW"
            || this.domain.currentSelectedRecord.rStatus == 'I' || this.domain.getDisableUpdatedPlanStatus());
        } else {
            this.domain.routeScreenReadOnly.set(true);
        }

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CREATE', () => {
            this.navigateToRouteTab();
        });

        this.subscribeToEventQueueService(this.domain, 'ROUTING_CHANGED', () => {
            self.opStepListGridData.set(self.domain.routingData.operationSteps);
            self.domain.routeCodeDataLoaded.set(true);
            if (self.opStepListGridData() && self.opStepListGridData().length > 0) {
                self.selectedStepIndex.set(0);
                self.selectedStep.set(self.opStepListGridData()[self.selectedStepIndex()]);
                self.domain.currentSelectedRoutingOperationStep = self.selectedStep();
                let dataGrid = this.opStepListGridComponent()?.getGridInstance();
                if (dataGrid) {
                    dataGrid.selectRows(self.selectedStep(), true );
                }
            } else {
                self.opStepListGridData.set([]);
                self.domain.routingData.operationSteps = self.opStepListGridData();
                self.selectedStepIndex.set(0);
                self.selectedStep.set({});
                self.domain.currentSelectedRoutingOperationStep = self.selectedStep();
            }
            self.opRecordedEdited.set(false);
            self.domain.recordEdited.set(false);
            self.recordEdited.set(false);
        });

        this.subscribeToEventQueueService(this.domain, 'GO_TO_MFG_SPECIFIC_INSTRUCTION', () => {
            self.domain.currentSelectedRoutingOperationStep = self.selectedStep();
            self.domain.selectedRouteStepForNavigationPurpose = self.selectedStep();
            this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist'], {});

        }); 
        this.subscribeToEventQueueService(this.mfgRoutingDomain, "SET_SCREEN_VIEW_ONLY", () => {
            self.domain.routeScreenReadOnly.set(true);
        });

        this.subscribeToEventQueueService(this.mfgRoutingDomain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            self.opStepListGridData.set(self.domain.routingData.operationSteps);
        });

        // Effect for grid initialization
        effect(() => {
            const grid = this.opStepListGridComponent();
            if (grid) {
                this.opStepListGridHelper = new GridHelper(
                    this.angularDataService,
                    this.gridListContainer(),
                    this.opStepListGenericName(),
                    grid.getGridInstance()
                );
                this.gridListConfig.set(this.getListGridConfigs());
            }
        }, { allowSignalWrites: true });

        // Effect for operation find form component
        effect(() => {
            const component = this.operationFindFormRef();
            if (component) {
                this.operationFindFormComponent.componentSetter(component);
            }
        }, { allowSignalWrites: true });
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngAfterViewInit(): void {
        // Grid initialization moved to effect in constructor
        if (this.domain?.routingData?.gRouteCode?.grouteCodePk > 0) {
            this.lockStatusCheck(this.domain.routingData.gRouteCode.grouteCodePk, this.notificationService, this.mfgRoutingDomain);
        }
    }

    addStepRelation() {
        var self = this;
        this.dataEdited();
        this.domain.recordEdited.set(true);
        this.recordEdited.set(true);
        this.opNewRecord.set(true);
        this.domain.routeRecordEdited.set(true);
        let params = {
            "stepOrderSub":           1,
            "routeNumber":            self.domain.routingData.gRouteCode.routeNumber,
            "altOperation":           "N",
            "launchExternalType":     !self.domain.alwEditRouteInspStepOnly() ? "N" : "I",
            "operationCode":          '',
            "routingSequenceId":      self.domain.routingData.gRouteCode.routingSequenceId,
            "opControlInspection":    'F',
            "opControlManufacturing": 'F',
            "opControlOsp":           'F',
            "fromHost":               'F',
            "reworkStep":             'F',
            "businessUnit":           this.userData.businessUnit,
            // TFS-2093935-JMW-0014.04: Date effectiveness fields
            "startDate":              new Date(),   // Default to current date on new insert
            "endDate":                null,        // Default to NULL
            "addedAt":                new Date().getTime(), // this is a unique id for the step without pk,
            "auditTrailRevision":     self.domain.routingData.gRouteCode?.auditTrailRevision
        };
        this.selectedStepIndex.set(this.selectedStepIndex() != null ? this.selectedStepIndex() + 1 : this.opStepListGridData().length);
        if (this.selectedStepIndex() > this.opStepListGridData().length) {
            this.selectedStepIndex.set(this.opStepListGridData().length);
        }
        this.opStepListGridData().splice(this.selectedStepIndex(), 0, params);
        this.selectedStep.set(params);
        this.domain.currentSelectedRoutingOperationStep = params;
        this.newRec = this.selectedStepIndex();
        let dataGrid = this.opStepListGridComponent()?.getGridInstance( );
        this.selectStepRowByIndexOfOpStepListGridData( this.selectedStepIndex(), dataGrid);
        this.clearCommonOperationCheck(this);
    }

    RowValidation(data, applyingStepList) {
        let response = true;
        if (data.stepOrder) {
            if (data.operationCode) {
                var duplicate = 0;
                for (var i = 0; i < this.opStepListGridData().length;i++) {
                    if ((this.opStepListGridData()[i].stepOrder == data.stepOrder) &&
                    ((this.opStepListGridData()[i].stepOrderSub == data.stepOrderSub))) {
                        duplicate++;
                    }
                }
                if (duplicate > 1) {
                    response = false;
                    this.warningMessage = this.lang().DUPLICATE_ROUTING_STEP;
                    showModal("#generalRoutingOpWarningModal");
                }
            } else {
                response = false;
                this.warningMessage = this.lang().BLANK_OPERATION_CODE;
                showModal("#generalRoutingOpWarningModal");
            }
        } else {
            response = false;
            this.warningMessage = this.lang().BLANK_STEP_ORDER;
            showModal("#generalRoutingOpWarningModal");
        }

        if (data.opControlInspection == "T" && data.launchExternalType != "I") {
            if (data.opControlInspection == "T" && data.launchExternalType != "S") {
                response = false;
                this.warningMessage = this.lang().OPERATION_CODE_INSPECTION;
                showModal("#generalRoutingOpWarningModal");
            }
        }

        if (data.opControlInspection != "T" && data.launchExternalType != "N" && data.launchExternalType != "P") {
            response = false;
            this.warningMessage = this.lang().OPERATION_CODE_NOT_INSPECTION;
            showModal("#generalRoutingOpWarningModal");
        }

        response = response && this.opStepListValid(data, applyingStepList);
        
        // TFS-2093935-JMW-0014.04, 0014.06, 0014.08: Date effectiveness validation
        if (!this.validateOperationStepDates(data)) {
            response = false;
        }

        return response;
    }
    /**
     * Validate operation step date effectiveness
     * TFS-2093935-JMW-0014.04, 0014.06, 0014.08
     */

    validateOperationStepDates(data): boolean {
        // // PREVENT-UM-0002: Start Date is required
        if( !data.startDate || data.startDate === null || data.startDate === '' ) {
            this.warningMessage = this.lang().STARTING_DATE_REQUIRED;
            // TFS-2093935-JMW-0014.05: Focus to Start Date after modal closes
            $('#generalRoutingOpWarningModal').one('hidden.bs.modal', () => {
                this.setFocusToDateField(data, 'startDate');
            });
            showModal("#generalRoutingOpWarningModal");
            return false;
        }
        // PREVENT-UM-0004: End Date >= Start Date
        if( data.endDate && data.startDate ){
            let startTime = new Date(data.startDate).getTime();
            let endTime = new Date(data.endDate).getTime();
            if ( endTime <startTime ) {
                this.warningMessage = this.lang().VERIFY_ENDING_DATE;
                // TFS-2093935-JMW-0014.10: Focus to End Date after modal closes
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

            if (parentSubStep.stepOrderSub ==  data.stepOrderSub) {
                // This IS the parent substep - check that its date is <= all other substeps
                const childSubSteps = this.opStepListGridData().filter( step =>
                    step.stepOrder === data.stepOrder && step.stepOrderSub > data.stepOrderSub
                );

                for ( const childStep of childSubSteps ) {
                    if ( childStep.startDate ) {
                        const childStepTime = new Date(childStep.startDate).getTime();
                        if(currentStepTime > childStepTime) {
                            this.warningMessage = this.lang().VERIFY_ASSO_STEP_ORDER;
                            // TFS-2093935-JMW-0014.07: Focus to Start Date after modal closes
                            $('#generalRoutingOpWarningModal').one('hidden.bs.modal', () => {
                                this.setFocusToDateField(data, 'startDate');
                            });
                            showModal("#generalRoutingOpWarningModal");
                            return false;
                        }
                    }
                }
            } else if (parentSubStep.stepOrderSub < data.stepOrderSub) {
                //This is NOT the parent - validate the parent date <= current date
                if ( parentSubStep.startDate ) {
                    const parentStepTime = new Date(parentSubStep.startDate).getTime();
                    if( parentStepTime > currentStepTime ) {
                        this.warningMessage = this.lang().VERIFY_ASSO_STEP_ORDER;
                        // TFS-2093935-JMW-0014.07: Focus to Start Date after modal closes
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
     * Example: If Step 10 has substeps 4, 5, 6 â†’ Parent is 10.4
     * TFS-2093935-JMW-0014.06
     */
    findParentSubStep(stepOrder: number): any {
        // Get all sub-steps for the same step order
        const allSubSteps = this.opStepListGridData().filter(step =>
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
     * TFS-2093935-JMW-0014.05, 0014.07, 0014.10
     */
    setFocusToDateField(data: any, fieldName: string): void {
        if (this.opStepListGridComponent) {
            const dataGrid = this.opStepListGridComponent()?.getGridInstance();
            const rowIndex = this.opStepListGridData().indexOf(data);
            if (rowIndex >= 0) {
                setTimeout(() => {
                    dataGrid.editCell(rowIndex, fieldName);
                }, 100);
            }
        }
    }

    saveStepRelation() {
        if(this.opStepListGridComponent){
            const dataGrid = this.opStepListGridComponent()?.getGridInstance();
            dataGrid.closeEditCell();
        }
        if (this.RowValidation(this.selectedStep(), false)) {
            this.opRecordedEdited.set(false);
            this.domain.recordEdited.set(false);
            this.recordEdited.set(true);
            this.opNewRecord.set(false);
            this.newRec = this.selectedStepIndex();
            this.alternateGrpPopulating.set(false);
            // if (this.dataWithCommaneOperation != null && this.isCommaneOperation) {
            //     let warningMessage = this.lang().REMOVING_THE_OPERATION_COMMON_OPERATION_FLAG_WILL_CLONE_THE_OPERATION_CODE_AND_UPDATE_THE_ROUGING_TO_MAKE_THE_OPERATION_CODE_PLAN_SPECIFIC;
            //     warningMessage = warningMessage.replace("%1%", '(' + this.dataWithCommaneOperation.operationCode + ')');

            //     this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            //         if (res != this.enums.MESSAGE_DIALOG_BOX.YES) {
            //             this.rowCancelChanges();
            //         }
            //     });
            this.clearCommonOperationCheck(this);
            // }
        }
    }

    clearCommonOperationCheck(self) {
        self.dataWithCommaneOperation = null;
        self.isCommaneOperation.set(false);
    }

    rowCancelChanges() {
        if (this.opNewRecord() == true) {
            this.opStepListGridData().splice(this.selectedStepIndex(), 1);
            if (this.opStepListGridData().length > 0) {
                if (this.selectedStepIndex() == 0) {
                    this.selectedStep.set(this.opStepListGridData()[this.selectedStepIndex()]);
                } else {
                    this.selectedStepIndex.set(this.selectedStepIndex() - 1);
                    this.newRec = this.selectedStepIndex();
                    this.selectedStep.set(this.opStepListGridData()[this.selectedStepIndex()]);
                }
                let dataGrid = this.opStepListGridComponent()?.getGridInstance();
                dataGrid.selectRows(this.selectedStep(), false );
            }
        } else {
            if (this.selectedStepCopy) {
                this.selectedStep.set(this.selectedStepCopy);
                this.opStepListGridData()[this.selectedStepIndex()] = this.selectedStepCopy;
            }
        }

        this.domain.currentSelectedRoutingOperationStep = this.selectedStep();
        this.opRecordedEdited.set(false);
        this.domain.recordEdited.set(false);
        this.opNewRecord.set(false);
        this.alternateGrpPopulating.set(false);
        this.clearCommonOperationCheck(this);
        if (this.domain?.routingData?.gRouteCode?.grouteCodePk > 0) {
            this.unlockRecord(this.domain.routingData.gRouteCode.grouteCodePk, this.mfgRoutingDomain);
        }
    }

    checkIfTwoOperationStepSame(step1, step2) {
        return (step1.operationCode == step2.operationCode
            && step1.stepOrder == step2.stepOrder
            && step1.stepOrderSub == step2.stepOrderSub
            && step1.grouteOperationStepsPk == step2.grouteOperationStepsPk
            && step1.addedAt == step2.addedAt) || (
            step1.addedAt
                && step1.grouteOperationStepsPk == step2.grouteOperationStepsPk
                && step1.addedAt == step2.addedAt
        );
    }

    selectStepRowByIndexOfOpStepListGridData(index, dataGrid) {
        let record = lodash.get(this, 'opStepListGridData', [])[index];
        if (!dataGrid) {
            dataGrid = this.opStepListGridComponent()?.getGridInstance();
        }
        if (record && dataGrid) {
            let visibleDataRows = dataGrid.getVisibleRows();
            if (!visibleDataRows) {
                visibleDataRows = [];
            }
            let visibleIndex = visibleDataRows.findIndex(r => r.rowType == 'data' && this.checkIfTwoOperationStepSame(r.data, record));
            if (visibleIndex > -1) {
                dataGrid.selectRowsByIndexes([visibleIndex]);
            } else {
                dataGrid.selectRowsByIndexes([index]);
            }
        }
    }

    deleteStepRelation() {
        //this.domain.routeRecordEdited = true;
        this.dataEdited();
        this.domain.recordEdited.set(true);
        this.recordEdited.set(true);
        this.opStepListGridData().splice(this.selectedStepIndex(), 1);
        if (this.opStepListGridData().length > 0) {
            if (this.selectedStepIndex() == 0) {
                this.selectedStep.set(this.opStepListGridData()[this.selectedStepIndex()]);
            } else {
                this.selectedStepIndex.set(this.selectedStepIndex() - 1);
                this.newRec = this.selectedStepIndex();
                this.selectedStep.set(this.opStepListGridData()[this.selectedStepIndex()]);
            }
            this.domain.currentSelectedRoutingOperationStep = this.selectedStep();
            let dataGrid = this.opStepListGridComponent()?.getGridInstance();
            dataGrid.selectRows(this.selectedStep(), false );
        }
        this.clearCommonOperationCheck(this);
    }

    applyRequest() {
        this.warningMessage = this.lang().APPLY_SESSION_CHANGES;
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.applyStepRelation();
            } 
        });
        this.clearCommonOperationCheck(this);
    }

    trueToT(obj) {
        obj.opControlManufacturing = obj.opControlManufacturing === true || obj.opControlManufacturing == 'T' ? 'T' : 'F';
        obj.opControlInspection = obj.opControlInspection === true || obj.opControlInspection == 'T' ? 'T' : 'F';
        obj.opControlOsp = obj.opControlOsp === true || obj.opControlOsp == 'T' ? 'T' : 'F';
        obj.reworkStep = obj.reworkStep === true || obj.reworkStep == 'T' ? 'T' : 'F';
        obj.fromHost = obj.fromHost === true || obj.fromHost == 'T' ? 'T' : 'F';
    }

    applyStepRelation() {
        var allowSave = true;
        if (!this.validateOperationStepsList(this.opStepListGridData())) {
            return;
        }
        for (var i = 0; i < this.opStepListGridData().length;i++) {
            if (!this.RowValidation(this.opStepListGridData()[i], true)) {
                allowSave = false;
            }
            this.trueToT(this.opStepListGridData()[i]);
        }

        if (allowSave == true) {
            let params = {
                "businessUnit":            this.userData.businessUnit,
                "isNew":                   false,
                "planNumber":              this.domain.currentSelectedRecord.planNumber,
                "planRevision":            this.domain.currentSelectedRecord.planRevision,
                "routeCode":               this.domain.routingData.gRouteCode,
                "operationSteps":          this.opStepListGridData(),
                "forceCloneOperationList": (this.opStepListGridData() || []).filter(r => r.commonOperation === 'F').map(r => r.operationCode)
            };
            this.domain.oldRouteCode = lodash.cloneDeep(this.domain.routingData.gRouteCode);
            this.mdManufacturingPlanRoutingOpStepService.applyRoutingOperationStepsForMfg(params)
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('routingList: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal("#generalRoutingOpWarningModal");
                       
                    } else {
                        this.domain.routingData.gRouteCode = data.routeCode;
                        this.domain.routingData.operationSteps = data.operationSteps;
                        this.domain.clonedRoutingData = lodash.cloneDeep(this.domain.routingData);
                        // this.getOperationCodeDetailsListForMfg();
                        this.opStepListGridData.set(data.operationSteps);
                        this.domain.newRouteRecord.set(false);
                        this.domain.routeRecordEdited.set(false);
                        this.recordEdited.set(false);

                        for (let j = 0; j < this.opStepListGridData().length; j++) {
                            if (this.selectedStep().stepOrder == this.opStepListGridData()[j].stepOrder && this.selectedStep().stepOrderSub == this.opStepListGridData()[j].stepOrderSub) {
                                this.selectedStepIndex.set(j);
                            }
                        }

                        this.selectedStep.set(this.opStepListGridData()[this.selectedStepIndex()]);
                        this.domain.currentSelectedRoutingOperationStep = this.selectedStep();
                        this.domain.dispatchEvent("MASS_UPDATE_WORK_ORDER");
                        this.domain.currentScreenName.set(this.name);
                        this.newRec = this.selectedStepIndex();
                        this.domain.dispatchEvent("MASS_UPDATE_WORK_ORDER");
                        this.mdManufactruingPlanRoutingComponent.loadRoutingOperationsData(this.domain.routingData.gRouteCode);
                        this.resetRecordSubscription( this.domain.oldRouteCode.grouteCodePk, this.domain.routingData.gRouteCode.grouteCodePk, this.notificationService, this.mfgRoutingDomain);
                    }
                });
        }
    }
  
    cancelRequest() {
        this.warningMessage = this.lang().CANCEL_SESSION_CHANGES;
        this.clearCommonOperationCheck(this);
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
            if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.cancelStepRelation();
                if (this.domain?.routingData?.gRouteCode?.grouteCodePk > 0) {
                    this.unlockRecord(this.domain.routingData.gRouteCode.grouteCodePk, this.mfgRoutingDomain);
                }
            } 
        });
        
    }

    cancelStepRelation() {
        this.opRecordedEdited.set(false);
        this.domain.recordEdited.set(false);
        this.recordEdited.set(false);
        this.alternateGrpPopulating.set(false);
        this.mdManufactruingPlanRoutingComponent.cancelRouting();
    }

    getListGridConfigs () {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.gridListContainer()); //Load default config from Grid Component
        //When user reload the page then lang is null that's why we are passing empty object to prevent exception
        gridConfig.columns = this.mdManufacturingPlanRoutingOpStepService.getListGridColumns(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'cell',
            "allowUpdating": true,
        };

        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always'
        }
        
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
            superOnContentReady(e);
            // if (self.updateValueMap && e.component) {
            //     this.$timeout(() => {
            //         // e.component.columnOption("goperationPk").lookup.update();
            //         // e.component.columnOption("goperationPk").lookup.updateValueMap();
            //         // self.updateValueMap = false;
            //         e.component.refresh();
            //     }, 0);
            // }
            var keys = e.component.getSelectedRowKeys();

            if (keys.length != 0 && keys[0] && ((keys[0].commonOperation == 'T' || keys[0].commonOperation == true) && this.domain.routingData.gRouteCode.planApprovalStatus == 'NEW') ) {
                self.dataWithCommaneOperation = keys[0];
                // e.component.columnOption("commonOperation", "allowEditing", true);
            }

            if (self.dataWithCommaneOperation != null && keys.length != 0 && keys[0]) {
                if (keys[0].commonOperation == 'F' || keys[0].commonOperation == false) {
                    self.isCommaneOperation.set(true);
                }
            }

            if ( keys.length == 0 && !self.newRec) {
                this.selectStepRowByIndexOfOpStepListGridData(0, e.component);
                self.selectedStepIndex.set(0);
                self.selectedStep.set(self.opStepListGridData()[self.selectedStepIndex()]);
                self.domain.currentSelectedRoutingOperationStep = self.selectedStep();
            } else {
                this.selectStepRowByIndexOfOpStepListGridData(self.newRec, e.component);
            }
            if (this.domain.selectedRouteStepForNavigationPurpose && this.domain.selectedRouteStepForNavigationPurpose.operationCode) {
                let rowToSelect = e.component.getVisibleRows()
                    .filter(row => row.rowType == 'data')
                    .find(row => {
                        if (this.domain.selectedRouteStepForNavigationPurpose.stepOrder && this.domain.selectedRouteStepForNavigationPurpose.stepOrderSub) {
                            return row.data.operationCode === this.domain.selectedRouteStepForNavigationPurpose.operationCode
                                && row.data.stepOrder === this.domain.selectedRouteStepForNavigationPurpose.stepOrder
                                && row.data.stepOrderSub === this.domain.selectedRouteStepForNavigationPurpose.stepOrderSub;
                        } else {
                            return row.data.operationCode === this.domain.selectedRouteStepForNavigationPurpose.operationCode;
                        }
                    });
                if (rowToSelect) {
                    e.component.selectRows(rowToSelect.key, false);
                    if (this.domain.routeCodeDataLoaded()) {
                        this.domain.selectedRouteStepForNavigationPurpose = null;
                    }
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (self.opRecordedEdited() == false && e.selectedRowsData?.[0]) {
                self.selectedStepIndex.set(self.opStepListGridData().indexOf(e.selectedRowsData[0]));
                self.newRec = self.selectedStepIndex();
                self.selectedStep.set(self.opStepListGridData()[self.selectedStepIndex()]);
                self.domain.currentSelectedRoutingOperationStep = self.selectedStep();
            } else if (self.opRecordedEdited() == true) {
                this.selectStepRowByIndexOfOpStepListGridData(self.selectedStepIndex(), e.component);
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
        };

        gridConfig.onInitNewRow = ( e ) => {
            e.data.stepOrderSub = 1;
            e.data.routingNumber = this.domain.routingData.gRouteCode.routeNumber;
            e.data.altOperation = "N";
            e.data.launchExternalType = !this.domain.alwEditRouteInspStepOnly ? "N" : "I";
            e.data.routingSequenceId = this.domain.routingData.gRouteCode.routingSequenceId;
            e.data.opControlInspection = 'F';
            e.data.opControlManufacturing = 'F';
            e.data.opControlOsp = 'F';
            e.data.fromHost = 'F';
        };

        gridConfig.onCellClick = ( e ) => {
            if (lodash.get(e, "column.dataField", "") == "commonOperation") {
                if (e.data && ((e.data.commonOperation == 'T' || e.data.commonOperation == true) && this.domain.routingData.gRouteCode.planApprovalStatus == 'NEW') ) {
                    self.dataWithCommaneOperation = e.data;
                    // e.component.columnOption("commonOperation", "allowEditing", true);
                } else {
                    // e.component.columnOption("commonOperation", "allowEditing", false);
                }
            }
            if (e.rowType == 'data' && e.data) {
                let index = self.opStepListGridData().indexOf( e.data );
                console.log("Here is the opRecordedEdited", this.opRecordedEdited());
                console.log("opRecordedEdited self", self.opRecordedEdited());
                if (self.opRecordedEdited() == false) {
                    self.newRec = index ;
                    this.selectStepRowByIndexOfOpStepListGridData(self.newRec, e.component);
                } else {
                    if (index >= 0 && index != self.selectedStepIndex()) {
                        this.warningMessage = this.lang().SAVE_DATA_WARNING;
                        showModal("#generalRoutingOpWarningModal");
                       // angular.element('#generalRoutingOpWarningModal').modal('show');
                    }
                }
            }
        };

        gridConfig.onEditingStart = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditingStart', e );

            //var keys = e.component.getSelectedRowKeys();

            // if ( keys.length != 0 ) {
            //     self.newRec = self.opStepListGridData.indexOf( e.data );
            //     e.component.selectRowsByIndexes( self.newRec );
            // }
            var index = self.opStepListGridData().indexOf( e.data );
            if (self.opRecordedEdited() == true && (index >= 0 && index != self.selectedStepIndex())) {
                e.cancel = true;
            }
            if (e.data.launchExternalType == "P" && (e.column.dataField == "opControlInspection" || e.column.dataField == "opControlManufacturing" || e.column.dataField == "opControlOsp")) {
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
                    let dropDownList = [{}];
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
                    col.lookup = {
                        "dataSource":  dropDownList,
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.launchExternalType != null){
                            container.append(options.data.launchExternalType);
                        }
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if ( col.dataField === 'altOperation' ) {
                    col.lookup = {
                        "dataSource": [
                            { "key": 'Y', "value": 'Y' },
                            { "key": 'N', "value": 'N' }
    ],
                        "valueExpr":   'key',
                        "displayExpr": 'value'
                    };
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.altOperation != null){
                            container.append(options.data.altOperation);
                        }
                        let additionalCondition = options.data.alternateGrp && !self.alternateGrpPopulating();
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'stepOrder') {
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.stepOrder != null){
                            container.append(options.data.stepOrder);
                        }
                        let additionalCondition = options.data.alternateGrp && !self.alternateGrpPopulating();
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'stepOrderSub') {
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.stepOrderSub != null){
                            container.append(options.data.stepOrderSub);
                        }
                        let additionalCondition = options.data.alternateGrp && !self.alternateGrpPopulating();
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'alternateGrp') {
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.alternateGrp != null){
                            container.append(options.data.alternateGrp);
                        }
                        let additionalCondition = options.data.altOperation !== 'Y';
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition);
                    };
                }
                if (col.dataField === 'stepOrderDesc') {
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.stepOrderDesc != null){
                            container.append(options.data.stepOrderDesc);
                        }
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'reworkType') {
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.reworkType != null){
                            container.append(options.data.reworkType);
                        }
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'operationHours') {
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.operationHours != null){
                            container.append(options.data.operationHours);
                        }
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'priorityOverrideType') {
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.priorityOverrideType != null){
                            container.append(options.data.priorityOverrideType);
                        }
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
                if (col.dataField === 'routingSequenceId') {
                    col.cellTemplate = (container, options: any) => {
                        if(options.data.routingSequenceId != null){
                            container.append(options.data.routingSequenceId);
                        }
                        self.checkAndAddReadOnlyToCellTemplate(self, container, options, false);
                    };
                }
            });
        };

        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data") {
                // TFS-2093935-JMW-0014.03: Add red border to Start Date cell
                if (e.column.dataField === 'startDate') {
                    $(e.cellElement).addClass('required-field2');
                }
            }
        };

        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );

            if ( e.parentType == 'dataRow' ) {
                if (!this.allowUpdatingPlanRouting()) {
                    e.editorOptions.disabled = true;
                } else {
                    e.editorOptions.disabled = false;
               
                }
                let canOpEditSpecInst = self.canEditOpStep(e.row?.data);
                if ( e.dataField == 'launchExternalType' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canOpEditSpecInst;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false)  {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited.set(true);
                        if (args.value == "P") {
                            self.selectedStep().opControlInspection = false;
                            self.selectedStep().opControlManufacturing = true;
                            self.selectedStep().opControlOsp = false;
                        }
                    };
                } else if ( e.dataField == 'deptCode' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canOpEditSpecInst;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false)  {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited.set(true);
                    };
                } else if ( e.dataField == 'workCenter' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canOpEditSpecInst;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false)  {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited.set(true);
                    };
                } else if ( e.dataField == 'reworkType' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canOpEditSpecInst;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false)  {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited.set(true);
                    };
                } else if ( e.dataField == 'operationHours' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canOpEditSpecInst;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false)  {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited.set(true);
                    };
                } else if ( e.dataField == 'altOperation' ) {
                    e.editorOptions.readOnly = !canOpEditSpecInst || (e.row.data.alternateGrp && !self.alternateGrpPopulating());
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false)  {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited.set(true);
                    };
                } else if ( e.dataField == 'priorityOverrideType' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canOpEditSpecInst;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false)  {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value.toUpperCase());
                        self.opRecordedEdited.set(true);
                    };
                } else if ( e.dataField == 'routingSequenceId' ) {
                    e.editorElement.classList.add( "uppercase" );
                    e.editorOptions.readOnly = !canOpEditSpecInst;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false)  {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited.set(true);
                    };
                } else if (e.dataField == 'commonOperation') {
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false) {
                            self.selectedStep.set(e.row.data);
                            self.domain.currentSelectedRoutingOperationStep = self.selectedStep();
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                            let dataGrid = this.opStepListGridComponent()?.getGridInstance();
                            dataGrid.selectRows(self.selectedStep(), false);
                        } else if (e.row && e.row.data && self.selectedStepCopy
                            && e.row.data.stepOrder != self.selectedStepCopy.stepOrder
                            && e.row.data.stepOrderSub != self.selectedStepCopy.stepOrderSub) {
                            e.setValue(e.row.data.commonOperation);
                            return;
                        }
                        if (self.selectedStepCopy.commonOperation == 'T' || self.selectedStepCopy.commonOperation === true) {
                            e.setValue(args.value);
                            this.dataWithCommaneOperation = self.selectedStepCopy;
                            self.opRecordedEdited.set(true);
                        } else {
                            e.setValue(false);
                        }
                    };
                } else if (e.dataField == 'stepOrder') {
                    e.editorOptions.readOnly = !canOpEditSpecInst || (e.row.data.alternateGrp && !self.alternateGrpPopulating());
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited.set(true);
                    };
                } else if (e.dataField == 'stepOrderDesc') {
                    e.editorOptions.readOnly = !canOpEditSpecInst;
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited.set(true);
                    };
                } else if (e.dataField == 'stepOrderSub') {
                    e.editorOptions.readOnly = !canOpEditSpecInst || (e.row.data.alternateGrp && !self.alternateGrpPopulating());
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited.set(true);
                    };
                } else if (e.dataField == 'opControlInspection') {
                    if (!canOpEditSpecInst || e.row.data.launchExternalType == 'P') {
                        e.editorOptions.disabled = true;
                    }
                    e.editorOptions.onValueChanged = (args) => this.onValueChangedForEditableCheckboxInStepGrid(e, args);
                } else if (e.dataField == 'opControlManufacturing') {
                    if (!canOpEditSpecInst || e.row.data.launchExternalType == 'P') {
                        e.editorOptions.disabled = true;
                    }
                    e.editorOptions.onValueChanged = (args) => this.onValueChangedForEditableCheckboxInStepGrid(e, args);
                } else if (e.dataField == 'opControlOsp') {
                    if (!canOpEditSpecInst || e.row.data.launchExternalType == 'P') {
                        e.editorOptions.disabled = true;
                    }
                    e.editorOptions.onValueChanged = (args) => this.onValueChangedForEditableCheckboxInStepGrid(e, args);
                } else if (e.dataField == 'reworkStep') {
                    if (!canOpEditSpecInst || e.row.data.launchExternalType == 'P') {
                        e.editorOptions.disabled = true;
                    }
                    e.editorOptions.onValueChanged = (args) => this.onValueChangedForEditableCheckboxInStepGrid(e, args);
                } else if ( e.dataField == 'alternateGrp' ) {
                    e.editorOptions.onValueChanged = (args) => {
                        if (isNullOrEmptyString(args.previousValue)) {
                            self.alternateGrpPopulating.set(true);
                        }
                        if (self.opRecordedEdited() == false) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited.set(true);
                    };
                    e.editorOptions.readOnly = e.row.data.altOperation !== 'Y' || !canOpEditSpecInst;
                } else if (e.dataField == 'startDate') {
                    // TFS-2093935-JMW-0014.01, 0014.03: Add red border and control editability
                    e.editorElement.classList.add('required-field2');
                    // Only allow editing if not from host and can edit step
                    e.editorOptions.readOnly = !canOpEditSpecInst || e.row.data.fromHost === 'T';
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited.set(true);
                    };
                } else if (e.dataField == 'endDate') {
                    // TFS-2093935-JMW-0014.02: Control editability based on From Host flag
                    // Only allow editing if not from host and can edit step
                    e.editorOptions.readOnly = !canOpEditSpecInst || e.row.data.fromHost === 'T';
                    e.editorOptions.onValueChanged = (args) => {
                        if (self.opRecordedEdited() == false) {
                            self.selectedStepCopy = lodash.cloneDeep(self.selectedStep());
                        }
                        e.setValue(args.value);
                        self.opRecordedEdited.set(true);
                    };
                }
            }
            self.domain.recordEdited.set(self.opRecordedEdited());
        };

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

        gridConfig.stateStoring = this.opStepListGridHelper.initGridStateStoring();
        gridConfig.toolbar = this.opStepListGridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    onDeptCodeValueChanged(e, options){
        if (!this.opRecordedEdited()) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep());
        }
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.data.deptCode = e.value ? e.value.toUpperCase() : '';
        this.dataEdited();
        this.domain.recordEdited.set(true);
    }

    onWorkCenterValueChanged(e, options){
        if (!this.opRecordedEdited()) {
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep());
        }
        options.setValue(e.value ? e.value.toUpperCase() : '');
        options.data.workCenter = e.value ? e.value.toUpperCase() : '';
        this.dataEdited();
        this.domain.recordEdited.set(true);
    }

    canEditOpStep(data) {
        return !this.domain.alwEditRouteInspStepOnly || this.domain.allowedOpMethods.includes(lodash.get(data, "launchExternalType", ""));
    }

    onValueChangedForEditableCheckboxInStepGrid(e, args) {
        if (this.opRecordedEdited() == false) {
            let index = this.opStepListGridData().indexOf( e.row.data );
            if (e.row.data && index != this.selectedStepIndex()) {
                this.selectedStepIndex.set(index);
                this.newRec = this.selectedStepIndex();
                this.selectedStep.set(this.opStepListGridData()[this.selectedStepIndex()]);
                this.domain.currentSelectedRoutingOperationStep = this.selectedStep();
                this.selectStepRowByIndexOfOpStepListGridData(index, e.component);
            }
            this.selectedStepCopy = lodash.cloneDeep(this.selectedStep());
        }
        e.setValue(args.value);
        this.dataEdited();
    }

    openOperationFindForm(rowIndex) {
        if (this.allowUpdatingPlanRouting()) {
            let datagrid = this.opStepListGridComponent()?.getGridInstance();
            this.gridKey = datagrid.getKeyByRowIndex(rowIndex);
            if (this.opRecordedEdited()) {
                if (this.selectedStep() !== this.gridKey) {
                    return;
                }
            }
            if (!this.canEditOpStep(this.gridKey)) {
                return;
            }
            this.selectedStepIndex.set(this.opStepListGridData().indexOf(this.gridKey));
            this.selectedStep.set(this.gridKey);
            this.domain.currentSelectedRoutingOperationStep = this.selectedStep();
            datagrid.selectRows([this.selectedStep()], false);
            this.findFormLoaded.operationFindForm = true;
            this.lookUpParams = {
                "appliesTo": [
                    'APPLIES_TO_MFG'
                ],
                "planNumber": null,
                "launchExternalTypeList": []
            };
            if (this.domain.alwEditRouteInspStepOnly) {
                this.lookUpParams.launchExternalTypeList = this.domain.allowedOpMethods;
            }
            this.operationFindFormComponent.loadComponent().then(element => {
                element.showFindForm();
            });
            //openOperationFindForm(this, params, false);
        }
    }
    
    // operationFindFormGridClickOK(rows: OperationFindFormEvent) {
    //     if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
    //         if (this.findFormTarget == 'query') {
    //             this.domain.userData.operationCode = rows[0].operationCode;
    //         }
    //     }
    // }

    operationCodeFindFormClickOK(rows) {
        // this.findFormLoaded.operationFindForm = false;
        if (rows && rows.length > 0 && rows[0] && rows[0].operationCode) {
            if (rows[0].appliesToMfg == 'T') {
                if (!this.opRecordedEdited()) {
                    this.selectedStepCopy = lodash.cloneDeep(this.selectedStep());
                }
                this.gridKey.operationCode = rows[0].operationCode;
                this.gridKey.operationDesc = rows[0].operationDesc;
                this.gridKey.launchExternalType = rows[0].launchExternalType;
                this.gridKey.reworkStep = rows[0].reworkStep;
                this.gridKey.opControlInspection = rows[0].opControlInspection;
                this.gridKey.opControlManufacturing = rows[0].opControlManufacturing;
                this.gridKey.opControlOsp = rows[0].opControlOsp;
                this.gridKey.opcodeRevision = rows[0].revision;
                //this.gridKey.businessUnit = rows[0].businessUnit;

                // this.gridKey.fromHost = rows[0].opControlFromHost;
                // this.gridKey.hostOrganization = rows[0].hostOrganization;
                // this.gridKey.hostMrpType = rows[0].hostMrpType;
                this.gridKey.commonOperation = rows[0].commonOperation;
                this.gridKey.planNumber = rows[0].planNumber;
                this.gridKey.planRevision = rows[0].planRevision;
                this.gridKey.goperationHistPk = rows[0].goperationHistPk;
                this.dataEdited();
                this.domain.recordEdited.set(true);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('OP_NOT_APPLICABLE_TO_MFG_PLAN'), this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    workCenterFind(selectedRowPk) {
        if (this.allowUpdatingPlanRouting()) {
            let datagrid = this.opStepListGridComponent()?.getGridInstance();
            this.gridKey = this.getGridKeyForSelectedRow(selectedRowPk);
            if (this.opRecordedEdited()) {
                if (this.selectedStep() !== this.gridKey) {
                    return;
                }
            }
            if (!this.canEditOpStep(this.gridKey)) {
                return;
            }
            this.selectedStepIndex.set(this.opStepListGridData().indexOf(this.gridKey));
            this.selectedStep.set(this.gridKey);
            this.domain.currentSelectedRoutingOperationStep = this.selectedStep();
            datagrid.selectRows(this.selectedStep(), false);
            this.findFormLoaded.workCenterFindForm = true;
            this.workCenterFindFormComponent()?.showFindForm();
            //openWorkCenterFindForm(this);
            
        }
    }

    workCenterFindFormGridClickOK(data) {
        if (data && data[0].workCenter) {
            if (!this.opRecordedEdited()) {
                this.selectedStepCopy = lodash.cloneDeep(this.selectedStep());
            }
            this.gridKey.workCenter = data[0].workCenter;
            this.dataEdited();
            this.domain.recordEdited.set(true);
        }
    }

    openDepartmentFind(selectedRowPk) {
        if (this.allowUpdatingPlanRouting()) {
            let datagrid = this.opStepListGridComponent()?.getGridInstance();
            this.gridKey = this.getGridKeyForSelectedRow(selectedRowPk);
            if (this.opRecordedEdited()) {
                if (this.selectedStep() !== this.gridKey) {
                    return;
                }
            }
            if (!this.canEditOpStep(this.gridKey)) {
                return;
            }
            this.selectedStepIndex.set(this.opStepListGridData().indexOf(this.gridKey));
            this.selectedStep.set(this.gridKey);
            this.domain.currentSelectedRoutingOperationStep = this.selectedStep();
            datagrid.selectRows(this.selectedStep(), false);
            this.findFormLoaded.departmentFindForm = true;
            this.departmentFindFormComponent()?.showFindForm();
           // openDepartmentFindForm(this);
        }
    }

    departmentFindFormGridClickOK(rows) {
        if (rows != null && rows.length > 0) {
            if (!this.opRecordedEdited()) {
                this.selectedStepCopy = lodash.cloneDeep(this.selectedStep());
            }
            this.gridKey.deptCode = rows[0].deptCode;
            this.dataEdited();
            this.domain.recordEdited.set(true);
        }
    }

    gapInAlternateGroupExists(currentPos, limit) {
        return (currentPos > 0 && currentPos + 1 < limit
            && this.opStepListGridData()[currentPos + 1].alternateGrp && this.opStepListGridData()[currentPos - 1].alternateGrp
            && this.opStepListGridData()[currentPos].alternateGrp !== this.opStepListGridData()[currentPos + 1].alternateGrp
            && this.opStepListGridData()[currentPos - 1].alternateGrp === this.opStepListGridData()[currentPos + 1].alternateGrp);
    }

    existAlternateGroupWithoutSeq(currentPos, limit) {
        if ((currentPos - 1) >= 0 &&
            (this.opStepListGridData()[currentPos - 1].alternateGrp) != this.opStepListGridData()[currentPos].alternateGrp) {
            for (let index = currentPos - 2 ; index >= 0; index--) {
                if (this.opStepListGridData()[index].alternateGrp
                    && this.opStepListGridData()[index].alternateGrp == this.opStepListGridData()[currentPos].alternateGrp) {
                    return true;
                }
            }
        }

        if ((currentPos + 1) < limit &&
            (this.opStepListGridData()[currentPos + 1].alternateGrp) != this.opStepListGridData()[currentPos].alternateGrp) {
            for (let index = currentPos + 2 ; index < limit; index++) {
                if (this.opStepListGridData()[index].alternateGrp
                    && this.opStepListGridData()[index].alternateGrp == this.opStepListGridData()[currentPos].alternateGrp) {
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
            this.opNewRecord() ? 'INSERTION_OP_STEP_ALT_GRP_BREAKS_SEQUENCE' : 'EDITING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE';

        let currentPos = this.opStepListGridData()
            .findIndex(row => row.stepOrder === data.stepOrder
                                        && row.stepOrderSub === data.stepOrderSub && row.businessUnit === data.businessUnit);

        if (this.gapInAlternateGroupExists(currentPos, this.opStepListGridData().length)) {
            isValid = false;
            this.messageDialogBoxService.show(this.getVariMessage(errorMessage).replace("%1%", data.alternateGrp),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
               // focusGridCell(this.gridListContainer, currentPos, 'alternateGrp');
            });
        } else if (this.existAlternateGroupWithoutSeq(currentPos, this.opStepListGridData().length)) {
            isValid = false;
            errorMessage = 'APPLYING_OP_STEP_ALT_GRP_BREAKS_SEQUENCE';
            this.messageDialogBoxService.show(this.getVariMessage(errorMessage).replace("%1%", data.alternateGrp),
                this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
               // focusGridCell(this.gridListContainer, currentPos, 'alternateGrp');
            });
        }
        return isValid;
    }

    getGridKeyForSelectedRow(selectedRowPk) {
        let selectedRowIndex = this.opStepListGridData().findIndex(item => item.grouteOperationStepsPk === selectedRowPk);
        return this.opStepListGridData()[selectedRowIndex];
    }

    navigateToRouteTab() {
        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanrouting/mdmanufacturingplanroutingroute'], {});
    }

    canAddToPlan(): boolean {
        return this.domain.findRoutingStart() == true && !objectIsEmpty(this.domain.routingData.gRouteCode) &&
            this.domain.currentSelectedRecord.planApprovalStatus == 'NEW';
    }

    checkAndAddReadOnlyToCellTemplate(self, container, options, additionalCondition) {
        if (!self.canEditOpStep(options.data) || additionalCondition) {
            container.classList.add('readonly');
        } else {
            container.classList.remove('readonly');
        }
    }

    allowUpdatingPlanRouting(){
        return !this.domain.findRoutingStart() && !this.domain.routeScreenReadOnly && !objectIsEmpty(this.domain.routingData.gRouteCode)
        && this.domain.routingData.gRouteCode.planApprovalStatus == 'NEW';
    }

    modelClickYes() {
        
    }

    cleanup(eventType: CleanUpEvents, transitionInfo?: StateTransitionInfo): boolean | Promise<boolean> {
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        super.cleanup(eventType);
        if (eventType != "stateChange") {
            return true;
        } else if ((this.opRecordedEdited() || this.recordEdited()) && transitionInfo.goingToState != transitionInfo.leavingState) {
            this.showMessageBox('SAVE_DATA_WARNING', this.enums.MESSAGE_DIALOG_BOX.OK)
            return false;
        } else if (!transitionInfo.goingToState.includes("routing") && this.canAddToPlan()) {
            return this.showMessageBox('WARN_ON_NO_ADD_TO_PLAN', this.enums.MESSAGE_DIALOG_BOX.YESNO).then(choice => {
                return choice == this.enums.MESSAGE_DIALOG_BOX.YES;
            });
        }
        return true;
    }

    dataEdited(): void {
        if (this.hasPlanRevisionOrApprovalStatusChanged()) {
            this.rowCancelChanges();
            this.domain.routeScreenReadOnly.set(true);
            this.domain.isPlanUpdated.set(true);
            return;
        }
        this.opRecordedEdited.set(true);
        if (this.domain?.routingData?.gRouteCode?.grouteCodePk > 0) {
            this.lockRecord(this.domain.routingData.gRouteCode.grouteCodePk, this.mfgRoutingDomain);
        }
    }
}

