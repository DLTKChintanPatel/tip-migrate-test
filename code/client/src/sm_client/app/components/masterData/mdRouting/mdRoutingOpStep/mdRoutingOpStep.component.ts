// LINT_TAG 7107D80B3466CB12321C31DAD2625209F31220ADCB7B78ED3EC0479A67B4A4E6
'use strict';
import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import { map } from 'rxjs/operators';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { TipSharedService } from '../../../../sharedTools/tipSharedService.service';
import { showModal } from '../../../../utils/htmlComponentUtils';
import BaseComponentController, { CleanUpEvents, StateTransitionInfo } from '../../../baseComponent.controller';
import { DepartmentFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/departmentFindForm/departmentFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { WorkCenterFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridColumn, TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { GridHelper } from 'src/sm_client/app/components/tipBasicComponents/grid/gridHelper.util';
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
    standalone: true,
    imports: [
        CommonModule,
        GridComponent,
        FormsModule,
        MassUpdateWorkOrderComponent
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

    constructor(mdRoutingOpStepService : MdRoutingOpStepService, mdRoutingDomain: MdRoutingDomain, navigationService: NavigationService, tipSharedService: TipSharedService, angularDataService: AngularDataService, mdRoutingComponent: MdRoutingComponent, public notificationService: NotificationService, private router: Router){
        super("mdRoutingOpStep", angularDataService, navigationService, mdRoutingDomain,  tipSharedService);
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
                self.fillOpCodeDesc();
                let dataGrid = this.opStepGridListComponent.getGridInstance();
                self.updateColumnEditOption(self, dataGrid);
                if (self.opStepListGridData.length > 0) {
                    self.selectedStepIndex = 0;
                    self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
                    self.opRecordedEdited = false;
                    dataGrid.selectRows(self.selectedStep, false );
                }
                self.opRecordedEdited = false;
                self.lockStatusCheck(self.domain.routingData.routeCode.grouteCodePk, self.notificationService, self.domain);
        });

        this.subscribeToEventQueueService(this.domain, "SET_SCREEN_VIEW_ONLY", () => {
            this.domain.screenIsViewOnly = true;
        });

        this.subscribeToEventQueueService(this.domain, "RECORD_REFRESHED", () => {
            console.log('Record Refreshed');
            self.opStepListGridData = self.domain.routingData.operationSteps;
            self.fillOpCodeDesc();
            //this.router.navigate([this.navigationService.getRouteForState(this.tipSharedService.stateInfoService.getCurrentState()]), {}, {"reload": this.tipSharedService.stateInfoService.getCurrentState()});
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
                "operator":               ""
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

        return response;
    }

    saveStepRelation() {
        let success = false;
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
                this.domain.applyOrCancelShow = true;
            } else {
                this.domain.applyOrCancelShow = true;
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
        var allowSave = true;
        for (var i = 0; i < this.opStepListGridData.length;i++) {
            if (!this.RowValidation(this.opStepListGridData[i], true)) {
                allowSave = false;
            }
            this.trueToT(this.opStepListGridData[i]);
        }

        if (allowSave == true) {
            let params = {
                "businessUnit":   this.userData.businessUnit,
                "isNew":          false,
                "routeCode":      this.domain.routingData.routeCode,
                "operationSteps": this.opStepListGridData
            };
            this.oldRouteCode = lodash.cloneDeep(this.domain.routingData.routeCode);
            let routingPrevSn = this.domain.routingData.routeCode.grouteCodePk;
            this.angularDataService.saveUpdateRouting(params).pipe(map(response => response.body ))
                .subscribe(data => {
                    // TODO: Fix hlog usage - $log.info('routingList: ', data);
                    if (data.message) {
                        this.warningMessage = data.message;
                        showModal("#generalRoutingOpWarningModal");
                    } else {
                        if (this.domain.newRecord == true) {
                            this.domain.routingList.push(data.routeCode);
                            this.domain.selectedRouting = data.routeCode;
                            this.domain.selectedRoutingIndex = (this.domain.routingList.length - 1);
                        } else {
                            this.domain.routingList[this.domain.selectedRoutingIndex] = data.routeCode;
                            this.domain.selectedRouting = data.routeCode;
                        }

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
                    }
                });
        }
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
        this.domain.applyOrCancelShow = false;
        this.opRecordedEdited = false;
        this.mdRoutingComponent.cancelRouting();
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
            // TODO: Fix hlog usage - $log.info( 'onContentReady', e );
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
            // TODO: Fix hlog usage - $log.info( 'onSelectionChanged', e );
            if (self.opRecordedEdited == false) {
                self.selectedStepIndex = self.opStepListGridData.indexOf(e.selectedRowsData[0]);
                self.selectedStep = self.opStepListGridData[self.selectedStepIndex];
            } else {
                e.component.selectRowsByIndexes( [self.selectedStepIndex] );
            }
        };
        gridConfig.onRowClick = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onRowClick', e );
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
            // TODO: Fix hlog usage - $log.info( 'onEditingStart', e );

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
                            { "key": 'N', "value": 'N' }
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
            }
        };
        gridConfig.onEditorPreparing = ( e ) => {
            // TODO: Fix hlog usage - $log.info( 'onEditorPreparing', e );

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
                    }
                }
            }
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
                // TODO: Fix hlog usage - $log.info('routingList: ', data);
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
            }
        ];
        return columns;
    }

    openMassUpdate() {
        this.massUpdateWorkOrderComponent.openMassUpdateWorkOrder(this, this.oldRouteCode, this.domain.routingData.routeCode?.routeRev, true);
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
        // TODO: Fix hlog usage - $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "stateChange":
                super.cleanup();
                // TODO: Fix hlog usage - $log.info( "goingtostate=", transitionInfo.goingToState);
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
                // TODO: Fix hlog usage - $log.info("unloadHandler");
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
        if (this.domain?.routingData?.routeCode?.grouteCodePk > 0) {
            this.lockRecord(this.domain.routingData.routeCode.grouteCodePk, this.domain);
        }
    }
}

