'use strict';
import { AfterViewInit, ChangeDetectionStrategy, Component, effect, ElementRef, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavigationService } from 'src/sm_client/app/services/navigation.service';
import { TraceableConfigurationCommonController } from '../traceableConfigurationCommon';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DeviceApprovalService } from './deviceApproval.service';
import { TraceableConfigurationDomain } from '../traceableConfiguration.domain';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';
import { TraceableConfigurationService } from '../traceableConfiguration.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridConfig } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.types';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ItemMasterControlFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { hideModal, showModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
@Component({
	selector: 'device-approval',
    templateUrl: './deviceApproval.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        GridComponent,
        ItemMasterControlFindFormComponent
    ],
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class DeviceApproval extends TraceableConfigurationCommonController implements OnInit, OnDestroy, AfterViewInit {
    selectedUpperLevel = signal<any>(null);
    deviceApproved = signal<boolean>(false);
    isSerialized = signal<boolean>(false);
    approveDeviceHistoryButtonDisabled = signal<boolean>(false);
    isCheckOpenNC: boolean;
    isCheckClosedNonAcceptedDispoNC: boolean;
    preventMessageDeviceAppr = signal<string>('');
    snSetupObj: any;
    deviceApprHistGridContainer: string;
    deviceApprHistGridData = signal<any[]>([]);
    upperLevelIndex: number;
    exceptionTxt = signal<any>(null);
    hasItemMasterWarningVisited: boolean;
    hasOpenNcWarningVisited: boolean;
    hasUnacceptedNcDispWarningVisited: boolean;
    hasUnacceptedRecDispWarningVisited: boolean;
    hasUnacceptedIpDispWarningVisited: boolean;
    warningMessageDeviceAppr = signal<string>('');
    approveDeviceHistoryButtonLabel = signal<string>('');
    useDeviceHistoryRecordsOnly: boolean;
    exceptionResponse: any;
    ulPartNumber:string;
    warningMessageYesNo = signal<string>('');
    deviceApprHistGridConfig = signal<TipGridConfig<any> | null>(null);
    acceptedWorkOrderCombinations: string[];
    workOrderValidations: any[];
    currentWorkOrderValidationIndex: number;

    itemMasterControlForm = new LazyLoadedChildHelper<ItemMasterControlFindFormComponent>();
    itemMasterControlFormComponent = viewChild<ItemMasterControlFindFormComponent>(ItemMasterControlFindFormComponent);
    constructor(public deviceapprovalservice: DeviceApprovalService, public traceableConfigurationService: TraceableConfigurationService, public traceableconfigurationdomain: TraceableConfigurationDomain, public shopfloorexecutiondomain: ShopFloorExecutionDomain, public tipSharedService: TipSharedService, protected router: Router) {
        super( "tcDetail", traceableconfigurationdomain, traceableConfigurationService, tipSharedService, router );
        this.deviceapprovalservice = deviceapprovalservice;
        this.traceableconfigurationdomain = traceableconfigurationdomain;

        if (!this.domain.upperLevelsToApprove) {
            this.selectedUpperLevel.set(this.traceableconfigurationdomain.tcSelectedRow);
        } else {
            this.selectedUpperLevel.set(this.domain.upperLevelsToApprove[0]);
        }

        this.deviceApproved.set(this.selectedUpperLevel().deviceApproved  == "T" ? true : false);
        this.isSerialized.set(this.selectedUpperLevel().ulSerialNumber ? true : false);
        this.approveDeviceHistoryButtonDisabled.set(this.deviceApproved() ? false : true);
        this.isCheckOpenNC = true;
        this.isCheckClosedNonAcceptedDispoNC = true;
        this.preventMessageDeviceAppr.set("");
        this.snSetupObj = null;
        this.deviceApprHistGridContainer = "deviceApprHistGridContainer";
        this.deviceApprHistGridData.set([]);
        this.upperLevelIndex = 0;
        this.partNumberMRUValues = this.angularDataService.getMRUList("partNumberMRU");
        this.setWarningVisitedFlags();
        this.workOrderValidations = [];
        this.currentWorkOrderValidationIndex = 0;
        this.acceptedWorkOrderCombinations = [];

        if (isObjectNullOrEmpty(this.lang())) {
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
                this.setApproveDeviceHistoryButtonLabel(this.deviceApproved());
            });
        } else {
            this.setApproveDeviceHistoryButtonLabel(this.deviceApproved());
        }

        effect(() => {
            const component = this.itemMasterControlFormComponent();
            if (component) {
                this.itemMasterControlForm.componentSetter(component);
            }
        });

        super.activate();
        this.getSnSetUp();
        //this.setBraodcasts();
    }
    ngOnInit(): void {
        super.onInit();
    }
    ngOnDestroy(): void {
       super.onDestroy();
    }
    ngAfterViewInit(): void {
       
    }

    nextUpperLevel () {
        if (this.domain.upperLevelsToApprove && this.upperLevelIndex < this.domain.upperLevelsToApprove.length - 1) {
            this.upperLevelIndex++;
            this.deviceApproved.set(this.domain.upperLevelsToApprove[this.upperLevelIndex].deviceApproved  == "T" ? true : false);
            this.isSerialized.set(this.domain.upperLevelsToApprove[this.upperLevelIndex].ulSerialNumber ? true : false);
            this.approveDeviceHistoryButtonDisabled.set(this.deviceApproved() ? false : true);
            this.selectedUpperLevel.set(this.domain.upperLevelsToApprove[this.upperLevelIndex]);
            this.exceptionTxt.set(null);
        } else {
            if (!this.domain.upperLevelsToApprove) {
                this.domain.tcSelectedRow.deviceApproved = this.deviceApproved() ? "T" : "F";
            }
            this.domain.finishedDeviceApproval = this.domain.deviceApprovalForCompletion;
            if (this.tipSharedService.stateInfoService.getCurrentState().includes("sfetraceableconfiguration")) {
                this.navigate(['/app/shopfloorexecution/sfetraceableconfiguration/sfetcdetail']);
            } else {
                this.navigate(['/app/traceableconfiguration/tcdetail']);
            }
        }
    }

    setWarningVisitedFlags() {
        this.hasItemMasterWarningVisited = false;
        this.hasOpenNcWarningVisited = false;
        this.hasUnacceptedNcDispWarningVisited = false;
        this.hasUnacceptedRecDispWarningVisited = false;
        this.hasUnacceptedIpDispWarningVisited = false;
    }

    getSnSetUp() {
        this.deviceapprovalservice.getSnSetup().subscribe(data =>{
            if (data.message) {
                this.warningMessageDeviceAppr.set(data.message);

                this.tipSharedService.messageDialogBoxService.show(this.warningMessageDeviceAppr(), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.snSetupObj = data.snSetup;
            }
        });
    }

    setApproveDeviceHistoryButtonLabel(deviceApproved) {
        if (deviceApproved) {
            this.approveDeviceHistoryButtonLabel.set(this.lang().DISAPPROVE_DEVICE_HISTORY);
        } else {
            this.approveDeviceHistoryButtonLabel.set(this.lang().APPROVE_DEVICE_HISTORY);
        }
    }

    onclickExceptions(ignoreAcceptedWoCombinations: boolean) {
        if (ignoreAcceptedWoCombinations) {
            this.acceptedWorkOrderCombinations = [];
        }

        let param = {
            "loginId":                     this.userData.loginId,
            "businessUnit":                this.userData.businessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "orderNum":                    this.selectedUpperLevel().workOrder,
            "partNumber":                  this.selectedUpperLevel().ulPartNumber,
            "serialNumber":                this.selectedUpperLevel().ulSerialNumber,
            "dateCode":                    this.selectedUpperLevel().ulDateCode,
            "heatCode":                    this.selectedUpperLevel().ulHeatCode,
            "lotCode":                     this.selectedUpperLevel().ulLotCode,
            "traceCode":                   this.selectedUpperLevel().ulTraceCode,
            "inventoryItemNumber":         this.selectedUpperLevel().inventoryItemNumber,
            "checkException":              true,
            "useDeviceHistoryRecordsOnly": this.useDeviceHistoryRecordsOnly,
            "isSerialised":                this.isSerialized(),
            "ulsn":                        this.selectedUpperLevel().ulsn ? this.selectedUpperLevel().ulsn : 0,
            "acceptedWorkOrderCombinations": this.acceptedWorkOrderCombinations
        };
        this.deviceapprovalservice.getCheckDeviceApproval(param).subscribe(response =>{

            this.exceptionResponse = response.results;
            this.exceptionTxt.set(response.results.join("\n"));
            this.setWarningVisitedFlags();

            this.workOrderValidations = response.workOrderValidations || [];
            this.currentWorkOrderValidationIndex = 0;

            // $log.info('Exception Text:', this.exceptionTxt);
            this.approveDeviceHistoryButtonDisabled.set(!response.canApprove);
            if (this.workOrderValidations.length > 0) {
                this.showWorkOrderValidationDialog();
            } else {
                this.displayWarning();
            }
        });
        //this.exceptionTxt = '*** DEVICE HISTORY EXCEPTIONS WERE FOUND - CANNOT APPROVE ***';
    }

    onclickApproval() {
        let param = {
            "loginId":             this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "masterBusinessUnit":  this.userData.masterBusinessUnit,
            "orderNum":            this.selectedUpperLevel().workOrder,
            "partNumber":          this.selectedUpperLevel().ulPartNumber,
            "serialNumber":        this.selectedUpperLevel().ulSerialNumber,
            "dateCode":            this.selectedUpperLevel().ulDateCode,
            "heatCode":            this.selectedUpperLevel().ulHeatCode,
            "lotCode":             this.selectedUpperLevel().ulLotCode,
            // lotCode: this.tcdata.isSerialized? null :  this.tcdata.ulLotCode,
            "traceCode":           this.selectedUpperLevel().ulTraceCode,
            "inventoryItemNumber": this.selectedUpperLevel().inventoryItemNumber,
            "approved":            !this.deviceApproved(),
            "ulsn":                this.selectedUpperLevel().ulsn ? this.selectedUpperLevel().ulsn : 0
        };
        this.deviceapprovalservice.getapproveDeviceApproval(param).subscribe(response => {
            this.deviceApproved.set(!this.deviceApproved());
            this.exceptionTxt.set(response.results.join("\n"));
            this.selectedUpperLevel().deviceApproved = this.deviceApproved() === true ? "T" : "F";
            this.setApproveDeviceHistoryButtonLabel(this.deviceApproved());
            if (!this.deviceApproved()) {
                this.approveDeviceHistoryButtonDisabled.set(true);
            }
            this.domain.listRefreshForDetail = true;
        });
    }

    onclickDone() {
        this.nextUpperLevel();
    }

    onclickClear() {
        this.exceptionTxt.set('');
    }

    displayWarning() {
        this.warningMessageYesNo.set("");
        this.preventMessageDeviceAppr.set("");
        this.manageWarningOrExceptions();
        if (this.warningMessageYesNo()) {
            showModal('#warningYesNoModalDeviceAppr');

        } else if (this.preventMessageDeviceAppr()) {

            showModal('#preventModalDeviceAppr');
        }
    }

    manageWarningOrExceptions() {
        if (this.exceptionTxt().includes("Cannot perform Device Approval on a Configuration where the Part Number is on Hold") && !this.hasItemMasterWarningVisited) {
            this.warningMessageYesNo.set(this.lang().DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING);
            return;
        } else if (this.exceptionTxt().includes("OPEN NONCONFORMANCE") && !this.hasOpenNcWarningVisited) {
            if (this.snSetupObj.allowDevApprOpenNc == "M") {
                this.warningMessageYesNo.set(this.lang().OPEN_NONCONFORMACE_DEVICE_APPR_WARNING);
                return;
            } else if (this.snSetupObj.allowDevApprOpenNc == "P") {
                this.preventMessageDeviceAppr.set(this.lang().OPEN_NONCONFORMACE_DEVICE_APPR_EXCEPTION);
                return;
            }
        } else if (this.exceptionTxt().includes("UNACCEPTABLE NC DISPOSITION") && !this.hasUnacceptedNcDispWarningVisited) {
            if (this.snSetupObj.allowDevApprOpenNc == "M") {
                this.warningMessageYesNo.set(this.lang().UNACCEPTABLE_NC_DISPOSITION_WARNING);
                return;
            } else if (this.snSetupObj.allowDevApprOpenNc == "P") {
                this.preventMessageDeviceAppr.set(this.lang().UNACCEPTABLE_NC_DISPOSITION_EXCEPTION);
                return;
            }
        } else if (this.exceptionTxt().includes("POTENTIAL EXCEPTION [UNACCEPTABLE RECEIVER DISPOSITION]") && !this.hasUnacceptedRecDispWarningVisited) {
            this.warningMessageYesNo.set(this.lang().UNACCEPTABLE_RECEIVER_DISPOSITION_WARNING);
            return;
        } else if (this.exceptionTxt().includes("POTENTIAL EXCEPTION [UNACCEPTABLE IN-PROCESS DISPOSITION]") && !this.hasUnacceptedIpDispWarningVisited) {
            this.warningMessageYesNo.set(this.lang().UNACCEPTABLE_IP_INSPECTION_DISPOSITION_WARNING);
            return;
        }
    }

    warningClickYes() {
        if (this.warningMessageYesNo() == this.lang().DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING) {
            this.itemMasterControlForm.loadComponent().then(element=>{
                element.showFindForm(this.ulPartNumber, null, false);
            })
            this.hasItemMasterWarningVisited = true;
        } else if (this.warningMessageYesNo() == this.lang().OPEN_NONCONFORMACE_DEVICE_APPR_WARNING) {
            this.removeMessageFromException("OPEN NONCONFORMANCE");
            this.removeMessageFromException("Resp");
            // this.removeMessageFromException("EMPTY")
            this.exceptionTxt.set(this.exceptionResponse.join("\n"));
            this.approveDeviceHistoryButtonDisabled.set(!this.checkIfNoExceptionsInTextArea());
            this.hasOpenNcWarningVisited = true;
        } else if (this.warningMessageYesNo() == this.lang().UNACCEPTABLE_NC_DISPOSITION_WARNING) {
            this.removeMessageFromException("UNACCEPTABLE NC DISPOSITION");
            this.removeMessageFromException("Disposition");
            // this.removeMessageFromException("EMPTY")
            this.exceptionTxt.set(this.exceptionResponse.join("\n"));
            this.approveDeviceHistoryButtonDisabled.set(!this.checkIfNoExceptionsInTextArea());
            this.hasUnacceptedNcDispWarningVisited = true;
        } else if (this.warningMessageYesNo() == this.lang().UNACCEPTABLE_RECEIVER_DISPOSITION_WARNING) {
            this.removeMessageFromException("POTENTIAL EXCEPTION [UNACCEPTABLE RECEIVER DISPOSITION]");
            this.removeMessageFromException("RI");
            // this.removeMessageFromException("EMPTY")
            this.exceptionTxt.set(this.exceptionResponse.join("\n"));
            this.approveDeviceHistoryButtonDisabled.set(!this.checkIfNoExceptionsInTextArea());
            this.hasUnacceptedNcDispWarningVisited = true;
        } else if (this.warningMessageYesNo() == this.lang().UNACCEPTABLE_IP_INSPECTION_DISPOSITION_WARNING) {
            this.removeMessageFromException("POTENTIAL EXCEPTION [UNACCEPTABLE IN-PROCESS DISPOSITION]");
            this.removeMessageFromException("IP");
            // this.removeMessageFromException("EMPTY")
            this.exceptionTxt.set(this.exceptionResponse.join("\n"));
            this.approveDeviceHistoryButtonDisabled.set(!this.checkIfNoExceptionsInTextArea());
            this.hasUnacceptedIpDispWarningVisited = true;
        }

        hideModal('#warningYesNoModalDeviceAppr');
        if (this.warningMessageYesNo() != this.lang().DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING) {
            this.displayWarning();
        }
    }

    warningClickNo() {
        if (this.warningMessageYesNo() == this.lang().DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING) {
            this.hasItemMasterWarningVisited = true;
        } else if (this.warningMessageYesNo() == this.lang().OPEN_NONCONFORMACE_DEVICE_APPR_WARNING) {
            this.hasOpenNcWarningVisited = true;
        } else if (this.warningMessageYesNo() == this.lang().UNACCEPTABLE_NC_DISPOSITION_WARNING) {
            this.hasUnacceptedNcDispWarningVisited = true;
        } else if (this.warningMessageYesNo() == this.lang().UNACCEPTABLE_RECEIVER_DISPOSITION_WARNING) {
            this.hasUnacceptedRecDispWarningVisited = true;
        } else if (this.warningMessageYesNo() == this.lang().UNACCEPTABLE_IP_INSPECTION_DISPOSITION_WARNING) {
            this.hasUnacceptedIpDispWarningVisited = true;
        }
        hideModal('#warningYesNoModalDeviceAppr');
        this.displayWarning();
    }

    preventMessageClickOk() {
        if (this.preventMessageDeviceAppr() == this.lang().DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING) {
            this.hasItemMasterWarningVisited = true;
        } else if (this.preventMessageDeviceAppr() == this.lang().OPEN_NONCONFORMACE_DEVICE_APPR_EXCEPTION) {
            this.hasOpenNcWarningVisited = true;
        } else if (this.preventMessageDeviceAppr() == this.lang().UNACCEPTABLE_NC_DISPOSITION_EXCEPTION) {
            this.hasUnacceptedNcDispWarningVisited = true;
        }
        hideModal('#preventModalDeviceAppr');
        this.displayWarning();
    }

    removeMessageFromException(message) {
        if (this.exceptionResponse) {
            for (let i = 0;i < this.exceptionResponse.length; i++) {
                if (this.exceptionResponse[i].includes(message)) {
                    this.exceptionResponse[i] = "";
                }
            }
        }
    }

    checkIfNoExceptionsInTextArea() {
        if (this.exceptionResponse.length > 0) {
            for (let i = 0;i < this.exceptionResponse.length; i++) {
                if (this.exceptionResponse[i] != "" && this.exceptionResponse[i].includes("**** EXCEPTION") ) { //!= "*** DEVICE HISTORY EXCEPTIONS WERE FOUND - CANNOT APPROVE ***" && this.exceptionResponse[i] != "*** DEVICE HISTORY FOUND ***"
                    return false;
                }
            }
            return true;
        }
    }

    itemMasterClickOk() {
        this.warningClickNo();
    }

    getDeviceApprHistGridConfig () {
        let self = this;
        let gridConfig = GridComponent.getGridDefaultConfig(this.deviceApprHistGridContainer); //Load default config from Grid Component
        gridConfig.columns = this.deviceapprovalservice.getDeviceApprHistGridColumns( this.lang() );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        // gridConfig['editing'] = {
        //     mode: 'row'
        // }
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.height = 400;
        
        // gridConfig.stateStoring = initGridStateStoring( self.Scope, self.sfeOperationQuickGridContainer, self.sfeOperationQuickListGenericName );
        // gridConfig['onToolbarPreparing'] = (e) => {
        //     getToolBarConfig(e, self, self.sfeOperationQuickGridContainer, self.sfeOperationQuickListGenericName, self.gridConfigList, self.lang());
        // }
        return gridConfig;
    }

    openDeviceApprHistoryModal() {
        let params = {
            "ulsn":         this.selectedUpperLevel().ulsn,
            "businessUnit": this.userData.businessUnit
        };
        this.deviceapprovalservice.getSnUpperLevelHistory(params).subscribe(data =>{
            if (data.message) {
                this.warningMessageDeviceAppr.set(data.message);
                showModal('#warningModalDeviceAppr');
            } else {
                showModal('#upperLevelHistoryModal');
                this.deviceApprHistGridConfig.set(this.getDeviceApprHistGridConfig());
                this.deviceApprHistGridData.set(data.snUpperLevelHistList);
            }
        });
    }

    showWorkOrderValidationDialog() {
        if (this.currentWorkOrderValidationIndex >= this.workOrderValidations.length) {
            this.handleWorkOrderValidationsComplete();
            return;
        }

        let validation = this.workOrderValidations[this.currentWorkOrderValidationIndex];
        let message = this.generateWorkOrderValidationMessage(validation.validationKey, validation.rawData);

        if (validation.validationType === "PREVENT") {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK)
                .then(() => {
                    this.workOrderPreventClickOk();
                });
        } else if (validation.validationType === "SOFT") {
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                .then((result) => {
                    if (result === this.enums.MESSAGE_DIALOG_BOX.YES) {
                        this.workOrderSoftClickYes();
                    } else {
                        this.workOrderSoftClickNo();
                    }
                });
        }
    }

    /**
     * Handle completion of all Work Order validations
     * Re-invoke getCheckDeviceApproval if SOFT validations were accepted and no PREVENT validations exist
     */
    handleWorkOrderValidationsComplete() {
        // Check if there are any PREVENT Work Order validations (blocking exceptions)
        let hasPreventValidations = this.workOrderValidations.some(validation => validation.validationType === "PREVENT");
        if (hasPreventValidations) {
            this.displayWarning();
            return;
        }

        let softValidationsCount = this.workOrderValidations.filter(validation => validation.validationType === "SOFT").length;
        let acceptedCombinationsCount = this.acceptedWorkOrderCombinations ? this.acceptedWorkOrderCombinations.length : 0;

        if (softValidationsCount > 0 && acceptedCombinationsCount === softValidationsCount) {
            this.onclickExceptions(false);
        } else {
            this.displayWarning();
        }
    }

    /**
     * Generate Work Order validation message from validation key and raw data JSON
     * Replaces placeholders in language property with actual data values
     */
    generateWorkOrderValidationMessage(validationKey: string, rawData: string): string {
        let data = JSON.parse(rawData);
        let message = this.getVariMessage(validationKey);

        if (validationKey.includes('SERIALIZED_WO')) {
            message = message.replace('%1%', data.serialNum || '')
                            .replace('%2%', data.partNum || '')
                            .replace('%3%', data.workOrder || '')
                            .replace('%4%', data.status || '')
                            .replace('%5%', data.businessUnit);
        } else if (validationKey.includes('LOT_WO')) {
            message = message.replace('%1%', data.lotCode || '')
                            .replace('%2%', data.partNum || '')
                            .replace('%3%', data.workOrder || '')
                            .replace('%4%', data.status || '')
                            .replace('%5%', data.businessUnit);
        }

        return message;
    }

    /**
     * Generate combination key from raw data for tracking accepted combinations
     */
    generateCombinationKeyFromRawData(validationKey: string, rawData: string): string {
        let data = JSON.parse(rawData);

        if (validationKey.includes('SERIALIZED_WO')) {
            return `${data.serialNum || ''}#${data.partNum || ''}#${data.businessUnit || ''}`;
        } else if (validationKey.includes('LOT_WO')) {
            return `${data.lotCode || ''}#${data.partNum || ''}#${data.businessUnit || ''}`;
        }

        return '';
    }

    workOrderPreventClickOk() {
        if (this.currentWorkOrderValidationIndex < this.workOrderValidations.length) {
            let validation = this.workOrderValidations[this.currentWorkOrderValidationIndex];
            let message = this.generateWorkOrderValidationMessage(validation.validationKey, validation.rawData);
            this.exceptionTxt.update(current => current + "\n" + message);
            // Move to next validation
            this.currentWorkOrderValidationIndex = this.currentWorkOrderValidationIndex + 1;
            this.showWorkOrderValidationDialog();
        }
    }

    workOrderSoftClickYes() {
        if (this.currentWorkOrderValidationIndex < this.workOrderValidations.length) {
            let validation = this.workOrderValidations[this.currentWorkOrderValidationIndex];
            let combinationKey = this.generateCombinationKeyFromRawData(validation.validationKey, validation.rawData);
            if (combinationKey && this.acceptedWorkOrderCombinations.indexOf(combinationKey) === -1) {
                this.acceptedWorkOrderCombinations.push(combinationKey);
            }
            // Move to next validation
            this.currentWorkOrderValidationIndex = this.currentWorkOrderValidationIndex + 1;
            this.showWorkOrderValidationDialog();
        }
    }

    workOrderSoftClickNo() {
        if (this.currentWorkOrderValidationIndex < this.workOrderValidations.length) {
            let validation = this.workOrderValidations[this.currentWorkOrderValidationIndex];
            let message = null;
            if (validation.validationKey == 'EXCEPTION_OPEN_SERIALIZED_WO_FOR_DEVICE_APPROVE_WARNING') {
                message = this.generateWorkOrderValidationMessage('EXCEPTION_OPEN_SERIALIZED_WO_FOR_DEVICE_APPROVE_PREVENT', validation.rawData);
            } else {
                message = this.generateWorkOrderValidationMessage('EXCEPTION_OPEN_LOT_WO_FOR_DEVICE_APPROVE_PREVENT', validation.rawData);
            }
            this.exceptionTxt.update(current => current + "\n" + message);
            // Move to next validation
            this.currentWorkOrderValidationIndex = this.currentWorkOrderValidationIndex + 1;
            this.showWorkOrderValidationDialog();
        }
    }
}

