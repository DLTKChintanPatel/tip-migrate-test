import { Router } from '@angular/router';
import { signal } from '@angular/core';
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import BaseComponentController from "../../baseComponent.controller";
import { SpecificInstructionDomain } from "./specificInstruction.domain";
import { TipSharedService } from "../../../sharedTools/tipSharedService.service";
import { MdManufacturingPlanDomain } from "../../masterData/mdManufacturingPlan/mdManufacturingPlan.domain";
import { GridComponent } from "../../tipBasicComponents/grid/grid.component";
import lodash from "lodash";
import { TipGridColumn } from "../../tipBasicComponents/grid/grid.types";
import { isNullOrEmpty, isNullOrUndefined, isObjectNullOrEmpty, objectIsEmpty} from "../../../utils/objectUtils";
import { map } from "rxjs/operators";
import { SpecificInstructionListService } from "./specificInstructionList/specificInstructionList.service";
import DataSource from "devextreme/data/data_source";
import { SnSpecInstructions } from "src/sm_client/app/common/dataservice/domain/snSpecInstructions.model";
import { NotificationService } from "src/sm_client/app/common/notification/notification.service";

export class SpecificInstructionCommonController extends BaseComponentController {

    domain: SpecificInstructionDomain;
    mdManufacturingPlanDomain: MdManufacturingPlanDomain;
    tipSharedService: TipSharedService;
    messageDialogBoxService: any;
    isFromMfgPlan = signal<boolean>(false);
    urlNavigateToDetails: any;
    urlNavigateToQuery: any;
    urlNavigateToList: any;
    operationStepsGridContainer: string;
    operationStepsGridGenericName: string;
    operationStepsGridConfig = signal<any>(null);
    specificInstructionListService: SpecificInstructionListService;
    mapSource = signal<DataSource>(null);

    constructor(name: string, angularDataService: AngularDataService, specificInstructionDomain: SpecificInstructionDomain, navigationService: NavigationService, tipSharedService: TipSharedService, mdManufactruingPlanDomain : MdManufacturingPlanDomain, specificInstructionListService: SpecificInstructionListService, public notificationService: NotificationService, router: Router){
        super(name, angularDataService, navigationService, specificInstructionDomain, tipSharedService, router);
        this.tipSharedService = tipSharedService;
        this.domain = specificInstructionDomain;
        this.mdManufacturingPlanDomain = mdManufactruingPlanDomain;
        this.specificInstructionListService = specificInstructionListService;
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
        this.isFromMfgPlan.set(this.tipSharedService.stateInfoService.stateInfo.currentState.includes('/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions'));
        this.operationStepsGridContainer = "specInstSplitScreenOpStepGridContainer";
        this.operationStepsGridGenericName = "specInstSplitScreenOpStepGridGenericName";
        if(this.isFromMfgPlan()) {
            this.operationStepsGridConfig.set(this.getOperationStepsGridConfig());
        }

        this.subscribeToEventQueueService(this.domain, "REFRESH_RECORD", () => {
            console.log('Record Refreshed');
            this.refreshInstructionRecord();
        });
    }

    onInit(): void{
        super.onInit();
        this.initStateForManufacturingPlan();
    }

    isInMfgPlanSpecificInstruction() {
        let currentUrl = this.tipSharedService.stateInfoService.stateInfo.currentState;
        return !(currentUrl.includes('/app/codemaintenance/specificinstruction'));
    }

    setCurrentOpFilter(flag) {
        this.domain.showCurrentOperationSelected.set(flag);
    }

    getOperationStepsOfRoutingUnderMFGPlan() {
        if (this.isInMfgPlanSpecificInstruction()
         && this.domain.reloadOpSteps()) {
            this.domain.reloadOpSteps.set(false);
            if (this.mdManufacturingPlanDomain) {
                let params = {
                    "planNumber":   this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
                    "planRevision": this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
                    "businessUnit": this.userData.businessUnit
                };
                if (params.planNumber && params.planRevision && params.businessUnit) {
                    this.angularDataService.getManufacturingPlanRouteCode(params).pipe(map(response => response.body )).subscribe(data=> {
                        console.log(data);
                        if (data.message) {
                            this.warningMessage = data.message;
                            this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
                        } else {
                            if (!data) {
                                data = {};
                            }
                            this.domain.operationStepsGridData.set(data.operationSteps ? data.operationSteps : []);
                            if (this.domain.operationStepsGridData().length > 0) {
                                this.domain.selectedStep.set(this.domain.operationStepsGridData()[0]);
                                this.domain.createNewDisable.set(!this.canCreateSpecificInstruction());
                                this.domain.deleteDisable.set(!this.canEditSpecInst());
                                this.domain.operationStepsLoaded.set(true);
                                let dataGrid = this.domain.operationStepsGridComponent().getGridInstance();
                                if (dataGrid) {
                                    dataGrid.refresh();
                                }
                            }
                        }
                    });
                }
            } else {
                this.domain.operationStepsGridData.set([]);
            }
        }
    }

    getSpecificInstructionForPlan(fromTabName: string, self?: any) {
        if (this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit == null) {
            return;
        }
        let params = {
            "planNumber":   this.mdManufacturingPlanDomain.currentSelectedRecord.planNumber,
            "planRevision": this.mdManufacturingPlanDomain.currentSelectedRecord.planRevision,
            "businessUnit": this.mdManufacturingPlanDomain.currentSelectedRecord.businessUnit,
            "rStatus":      "A"
        };
        this.specificInstructionListService.getSpecificInstructiosForPlan(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.setValuesOfSpecificInstruction(fromTabName, self, data.specificInstructionList);
                if(fromTabName === "List") {
                    this.mapSource.set(new DataSource({
                        "store":    this.domain.specificInstructionGridData().slice(),
                        "paginate": false
                    }));
                    self.filterSpecInstGrid(true);
                }
            }
        });
    }

    setValuesOfSpecificInstruction(fromTabName: string, self: any, specificInstructionList: SnSpecInstructions[]) {
        this.domain.specificInstructionGridData.set(specificInstructionList? specificInstructionList : []);
        this.domain.currentSelectedSpecificInstructionRecord.set(this.domain.specificInstructionGridData().length > 0? lodash.cloneDeep(this.domain.specificInstructionGridData()[0]) : {});
        setTimeout(() => {
            if(fromTabName === "Details") {
                this.setDataFieldsofDetailstab(self);
            }
            if(fromTabName === "Approvals") {
                setTimeout(() => {
                    this.domain.dispatchEvent("APPROVAL_PARENT_RECORD_CHANGED");
                }, 300);
            }
        }, 300);
    }

    setDataFieldsofDetailstab(self: any) {
        self.specificInstructionRecord = this.domain.currentSelectedSpecificInstructionRecord();
        self.dateModified?.set(self.specificInstructionRecord.dateModified ? this.angularDataService.dateToFrmtDateDetailedWithoutAmPm( self.specificInstructionRecord.dateModified ) : null);
        if(!isNullOrUndefined(self.specificInstructionAttachmentSettings)) {
            self.specificInstructionAttachmentSettings.attachmentGrp  = self.specificInstructionRecord.attachmentGrp? self.specificInstructionRecord.attachmentGrp : 0;
        }
        if(!isNullOrUndefined(self.visibleAttachmentSettings)) {
            self.visibleAttachmentSettings.attachmentGrp = self.specificInstructionRecord.attachmentGrpViewable? self.specificInstructionRecord.attachmentGrpViewable : 0;
        }
        self.initializeVariables();
        self.firstLoad?.set(true);
    }

    canCreateSpecificInstruction() {
        return !(
            this.domain.accessType() != 'E' ||
            lodash.get(this.domain.currentSelectedSpecificInstructionRecord(), 'RStatus', 'A') == 'I' ||
            (this.isFromMfgPlan() && lodash.get(this, 'mdManufacturingPlanDomain.currentSelectedRecord.planApprovalStatus', 'NEW') != 'NEW') ||
            (this.isFromMfgPlan() && (!this.userData.menuAccessMap.SFEfrmManufacturingPlan822 || this.userData.menuAccessMap.SFEfrmManufacturingPlan822.accessType != 'E')) ||
            (this.isFromMfgPlan() && !this.mdManufacturingPlanDomain.ifMfgPlanLatest())
        ) && (!this.isFromMfgPlan() || this.canEditSpecInstBasedOnSfeParam());
    }

    canEditSpecInst() {
        return this.canEditSpecInstBasedOnSfeParam();
    }

    canEditSpecInstBasedOnSfeParam() {
        let record = this.isFromMfgPlan() ? this.domain.selectedStep() : this.domain.currentSelectedSpecificInstructionRecord();
        return !this.domain.alwEditRouteInspStepOnly()
                || this.domain.allowedOpMethods().includes(lodash.get(record, "launchExternalType", ""));
    }

    getSplitScreenOpStepsGridColums(lang : Map<string, string>) {
        let columns: Array<TipGridColumn> = [ {
              "alignment": 'center',
              "dataField": 'stepOrder',
              "caption":   lang["STEP_ORDER"]
          },
          {
              "alignment": 'center',
              "dataField": 'stepOrderDesc',
              "caption":   lang["STEP_ORDER_DESCRIPTION"]
          },
          {
              "alignment": 'center',
              "dataField": 'stepOrderSub',
              "caption":   lang["SUB_STEP_ORDER"]
          },
          {
              "alignment": 'center',
              "dataField": 'operationCode',
              "caption":   lang["OPERATION_CODE"]
          },
          {
              "alignment": 'center',
              "dataField": 'operationDesc',
              "caption":   lang["OPERATION_CODE_DESCRIPTION"]
          },
          {
              "alignment": 'center',
              "dataField": 'launchExternalType',
              "caption":   lang["OPERATION_METHOD"]
          }
          ];
          return columns;
      }

    getOperationStepsGridConfig() {
        var self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.operationStepsGridContainer); //Load default config from Grid Component
        //When user reload the page then lang is null that's why we are passing empty object to prevent exception
        gridConfig.columns = this.getSplitScreenOpStepsGridColums(this.lang());
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.scrolling = {
            "mode": 'standard',
            "showScrollbar": 'always'
        }

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            superOnContentReady(e);
            // Regression fix: pre-migration this re-selected the step row via operationStepsGridData.indexOf(selectedStep).
            // Signals now replace the array reference on every reload, so indexOf returns -1 and nothing is highlighted.
            // Resolve the row by business-key fields instead (defaulting to the first row), and re-assert it on every
            // content-ready so the highlight survives the selection DevExtreme drops when the bound array changes.
            const opSteps = self.domain.operationStepsGridData();
            if (opSteps && opSteps.length > 0) {
                const selStep = self.domain.selectedStep();
                let selectedIndex = 0;
                if (!objectIsEmpty(selStep)) {
                    const matched = opSteps.findIndex(step => step.operationCode == selStep.operationCode
                        && step.stepOrder == selStep.stepOrder
                        && step.stepOrderSub == selStep.stepOrderSub);
                    if (matched > -1) {
                        selectedIndex = matched;
                    }
                }
                e.component.selectRowsByIndexes([selectedIndex]);
            }

            let selectedOperationStepInPlanRouting = lodash.get(this, 'mdManufacturingPlanDomain.selectedRouteStepForNavigationPurpose', null);
            if (this.domain.operationStepsLoaded() && selectedOperationStepInPlanRouting) {
                let indexOfSelectedStep = e.component.getVisibleRows()
                    .filter(row => row.rowType == 'data')
                    .findIndex(row => row.data.stepOrder == selectedOperationStepInPlanRouting.stepOrder
                        && row.data.stepOrderSub == selectedOperationStepInPlanRouting.stepOrderSub
                        && row.data.operationCode == selectedOperationStepInPlanRouting.operationCode);
                if (indexOfSelectedStep > -1) {
                    e.component.selectRowsByIndexes([ indexOfSelectedStep ]);
                    lodash.set(this, 'mdManufacturingPlanDomain.selectedRouteStepForNavigationPurpose', null);
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            let selectedIndex = self.domain.operationStepsGridData().indexOf(e.selectedRowsData[0]);
            self.domain.selectedStep.set(self.domain.operationStepsGridData()[selectedIndex]);
            // e.component.selectRowsByIndexes([selectedIndex]);
            self.domain.syncSpecificInstructionSelection.set(self.isInMfgPlanSpecificInstruction()
                && !self.domain.showCurrentOperationSelected()
                && !self.domain.syncOperationStepSelection());
            self.domain.createNewDisable.set(!self.canCreateSpecificInstruction());
            self.domain.deleteDisable.set(!self.canEditSpecInst());
            self.domain.dispatchEvent("OPERATION_STEP_SELECTION_CHANGED");
            self.domain.syncOperationStepSelection.set(false);
        };
        gridConfig.onRowClick = ( e ) => {
        };
        return gridConfig;
    }

    broadCastToRefreshSpecList() {
        this.domain.goToFormViewWithSingleInst.set(true);
        this.setCurrentOpFilter(true);
        this.navigate(['/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist'], {});
    }

    initStateForManufacturingPlan() {
        if (this.isInMfgPlanSpecificInstruction()) {
            this.domain.hideField.set({
                "planNumber":     false,
                "approvalStatus": false,
                "approvalType":   false,
                "planRevision":   false
            });

            this.urlNavigateToQuery = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionquery";
            this.urlNavigateToList = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructionlist";
            this.urlNavigateToDetails = "/app/masterdata/mdmanufacturingplan/mdmanufacturingplanspecificinstructions/mfgspecificinstructiondetails";
        } else {
            this.domain.hideField.set({
                "planNumber":     true,
                "approvalStatus": true,
                "approvalType":   true,
                "planRevision":   true
            });

            this.urlNavigateToQuery = "/app/codemaintenance/specificinstruction/specificinstructionquery";
            this.urlNavigateToList = "/app/codemaintenance/specificinstruction/specificinstructionlist";
            this.urlNavigateToDetails = "/app/codemaintenance/specificinstruction/specificinstructiondetails";
        }
        this.domain.createNewDisable.set(!this.canCreateSpecificInstruction());
    }

    setRecord(record, isFromQuery = false) {
        if (this.domain?.currentSelectedSpecificInstructionRecord()?.specInstSn && !isFromQuery) {
            this.unsubscribeRecord(this.domain.currentSelectedSpecificInstructionRecord().specInstSn, this.notificationService, this.domain);
        }
        this.domain.currentSelectedSpecificInstructionRecord.set(record);
        this.refreshInstructionRecord(true);
    }

    selectOperationStepBasedOnSelectedInstructionRecord() {
        if (this.isInMfgPlanSpecificInstruction() && this.domain.isListCreatedOutsideOfPlan()) {
            return;
        }

        let curSpecificInst = this.domain.currentSelectedSpecificInstructionRecord();
        let selectedRowsData = this.getMatchedOperationStepRows(curSpecificInst);
        if (selectedRowsData && selectedRowsData.length > 0) {
            let selectedIndex = this.domain.operationStepsGridData().indexOf(selectedRowsData[0]);
            this.domain.selectedStep.set(this.domain.operationStepsGridData()[selectedIndex]);
            let dataGrid = this.domain.operationStepsGridComponent().getGridInstance();
            dataGrid.selectRows(this.domain.selectedStep(), false);
        } else {
            this.domain.selectedStep.set({});
            this.deselectAllOperationStepRows();
        }
        this.domain.createNewDisable.set(!this.canCreateSpecificInstruction());
        this.domain.deleteDisable.set(!this.canEditSpecInst());
        this.domain.syncOperationStepSelection.set(false);
    }

    getMatchedOperationStepRows(curSpecificInst) {
        let selectedRowsData = this.domain.operationStepsGridData().filter(item => item.operationCode == curSpecificInst.operationCode
            && item.stepOrder == curSpecificInst.stepOrder
            && item.stepOrderSub == curSpecificInst.stepOrderSub);

        if (isNullOrEmpty(curSpecificInst.stepOrder) && isNullOrEmpty(curSpecificInst.stepOrderSub) && selectedRowsData.length == 0) {
            selectedRowsData = this.domain.operationStepsGridData().filter(item => item.operationCode == curSpecificInst.operationCode);
        }
        return selectedRowsData;
    }

    deselectAllOperationStepRows() {
        let dataGrid = this.domain.operationStepsGridComponent().getGridInstance();
        let keys = dataGrid.getSelectedRowKeys();
        dataGrid.deselectRows(keys);
    }

    checkGoingToStateToSaveModifiedData (transitionInfo) {
        let goingToState = transitionInfo.goingToState;
        if ( goingToState == "/app/codemaintenance/specificinstruction/specificinstructiondetails" ) {
            return false;
        }
        return true;
    }

    refreshInstructionRecord(isInstructionChanged: boolean = false) {
        // specInstSn is unique only within a BU, so re-select by identity, not list[0].
        const selected = this.domain.currentSelectedSpecificInstructionRecord();
        const selectedPk = selected?.snSpecInstructionsPk;
        const selectedBu = selected?.businessUnit;
        const selectedSn = selected?.specInstSn;
        const matches = (rec) =>
            (selectedPk != null && rec.snSpecInstructionsPk === selectedPk)
            || (rec.specInstSn === selectedSn && rec.businessUnit === selectedBu);

        let params = {
            "rStatus":       selected.RStatus,
            "businessUnit":  this.userData.businessUnit,
            "queryLbu":      this.domain.usingChildren(),
            "specInstSn":    selectedSn
        };

        this.angularDataService.getSpecificInstructionQueryResult(params).pipe(map(response => response.body )).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.messageDialogBoxService.show(this.getVariMessage(this.warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                const refreshed = data.specificInstructionList?.find(matches);
                if (refreshed) {
                    this.domain.currentSelectedSpecificInstructionRecord.set(refreshed);
                    let rowIndex = this.domain.specificInstructionGridData().findIndex(matches);
                    if ( rowIndex > -1 ) {
                        const updatedData = [...this.domain.specificInstructionGridData()];
                        updatedData[rowIndex] = refreshed;
                        this.domain.specificInstructionGridData.set(updatedData);
                    }
                    rowIndex = this.domain.currentSpecificInstructionGridResults().findIndex(matches);
                    if ( rowIndex > -1 ) {
                        const updatedResults = [...this.domain.currentSpecificInstructionGridResults()];
                        updatedResults[rowIndex] = refreshed;
                        this.domain.currentSpecificInstructionGridResults.set(updatedResults);
                    }
                }
                if (isInstructionChanged) {
                    if (this.domain.syncOperationStepSelection()) {
                        this.selectOperationStepBasedOnSelectedInstructionRecord();
                    }
                    this.domain.dispatchEvent("SPECIFIC_INSTRUCTION_RECORD_CHANGED");
                } else {
                    this.domain.dispatchEvent('RECORD_REFRESHED');
                }
            }
        });
    }

    hasPlanRevisionOrApprovalStatusChanged(): boolean {
        if (!this.isFromMfgPlan() ||  !this.mdManufacturingPlanDomain.isMfgPlanUpdated()) {
            return false;
        }
        const latestPlan = this.mdManufacturingPlanDomain.latestManufacturingPlan;
        const currentRecord = this.mdManufacturingPlanDomain.currentSelectedRecord;

        if (isObjectNullOrEmpty(latestPlan)) {
            return false;
        }
        let higherOreLower = 'higher';
        if (latestPlan.planRevision !== currentRecord.planRevision) {
            higherOreLower = latestPlan.planRevision > currentRecord.planRevision? 'higher': 'lower';
            this.showMismatchWarning(
                "MFG_PLAN_SAVED_PLAN_REVISION_MISMATCH_MESSAGE",
                latestPlan.planRevision.toString(),
                higherOreLower
            );
            this.mdManufacturingPlanDomain.setDisableUpdatedPlanStatus(true);
            return true;
        }

        if (latestPlan.planApprovalStatus !== currentRecord.planApprovalStatus) {
            this.showMismatchWarning(
                "MFG_PLAN_SAVED_PLAN_APPROVAL_STATUS_MISMATCH_MESSAGE",
                latestPlan.planApprovalStatus
            );
            this.mdManufacturingPlanDomain.setDisableUpdatedPlanStatus(true);
            return true;
        }

        return false;
    }



    private showMismatchWarning(messageKey: string, planRevisionOrStatus: string, higherOreLower: string = 'higher'): void {
        const rawMessage = this.getVariMessage(messageKey);
        this.warningMessage = rawMessage.replace("%1%", planRevisionOrStatus);
        this.warningMessage = this.warningMessage.replace("%2%", higherOreLower);
        this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    viewOnlyCheckForMfgPlan(): boolean {
        return this.isFromMfgPlan() && !objectIsEmpty(this.mdManufacturingPlanDomain) && this.mdManufacturingPlanDomain.getDisableUpdatedPlanStatus();
    }

    clearLockStateAndUnsubscribe(): void {
        if (this.domain.lockedSn > 0 && !this.domain.lockedByOther) {
            this.unlockRecord(this.domain.lockedSn, this.domain);
        }
        this.domain.lockedByOther = false;
        this.domain.lockedSn = 0;
        this.domain.lastCheckedLockSn = undefined;
        this.domain.recordLockStatusMessage = '';
        while (this.domain.topicSubscribers.length > 0) {
            const sub = this.domain.topicSubscribers.pop();
            this.notificationService.unsubscribe(sub.topic, sub.scope);
        }
    }

    checkAndSubscribeToLock(specInstSn: number): void {
        if (specInstSn && specInstSn > 0 && specInstSn !== this.domain.lastCheckedLockSn) {
            while (this.domain.topicSubscribers.length > 0) {
                const sub = this.domain.topicSubscribers.pop();
                this.notificationService.unsubscribe(sub.topic, sub.scope);
            }
            this.lockStatusCheck(specInstSn, this.notificationService, this.domain);
            this.domain.lastCheckedLockSn = specInstSn;
        } else if (specInstSn && specInstSn > 0 && this.domain.lockedByOther) {
            this.setScreenReadOnly(this.domain);
        }
    }
}
