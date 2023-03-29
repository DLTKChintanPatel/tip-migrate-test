// LINT_TAG 131A3165D626B4917DDACADB672F4C5C74925426F0297CDAE13A1387708944AB
'use strict';
import $log from 'hlog';
import TraceableConfigurationController from '../traceableConfiguration.controller';
import { checkItemMasterControl } from '../../common/itemMasterControlForm/itemMasterControlForm.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridGetSelectedRowsDataAll } from '../../grid/grid.controller';
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { TraceableConfigurationCommonController } from '../traceableConfigurationCommon';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { DeviceApprovalService } from './deviceApproval.service';
import { TraceableConfigurationDomain } from '../traceableConfiguration.domain';
import { ShopFloorExecutionDomain } from '../../shopFloorExecution/shopFloorExecution.domain';
import { TraceableConfigurationService } from '../traceableConfiguration.service';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TipGridConfig } from '../../tipBasicComponents/grid/grid.types';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { ItemMasterControlFindFormComponent } from '../../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
@Component({
	selector: 'device-approval',
    templateUrl: './deviceApproval.html'
})
export class DeviceApproval extends TraceableConfigurationCommonController implements OnInit, OnDestroy, AfterViewInit {
    selectedUpperLevel: any;
    deviceApproved: boolean;
    isSerialized: boolean;
    approveDeviceHistoryButtonDisabled: boolean;
    isCheckOpenNC: boolean;
    isCheckClosedNonAcceptedDispoNC: boolean;
    preventMessageDeviceAppr: string;
    snSetupObj: any;
    deviceApprHistGridContainer: string;
    deviceApprHistGridData: any[];
    upperLevelIndex: number;
    exceptionTxt: any;
    hasItemMasterWarningVisited: boolean;
    hasOpenNcWarningVisited: boolean;
    hasUnacceptedNcDispWarningVisited: boolean;
    hasUnacceptedRecDispWarningVisited: boolean;
    hasUnacceptedIpDispWarningVisited: boolean;
    warningMessageDeviceAppr: string;
    approveDeviceHistoryButtonLabel: string;
    useDeviceHistoryRecordsOnly: boolean;
    exceptionResponse: any;
    ulPartNumber:string;
    warningMessageYesNo: string;
    deviceApprHistGridConfig: TipGridConfig<any>;

    @ViewChild('warningYesNoModalDeviceAppr', { static: false }) warningYesNoModalDeviceAppr: ElementRef;
    @ViewChild('warningModalDeviceAppr', { static: false }) warningModalDeviceAppr: ElementRef;
    @ViewChild('upperLevelHistoryModal', { static: false }) upperLevelHistoryModal: ElementRef;
    @ViewChild('preventModalDeviceAppr', { static: false }) preventModalDeviceAppr: ElementRef;

     itemMasterControlForm = new LazyLoadedChildHelper<ItemMasterControlFindFormComponent>();
    @ViewChild(ItemMasterControlFindFormComponent) set  ItemMasterControlFormFormInit(e: ItemMasterControlFindFormComponent) {
        this.itemMasterControlForm.componentSetter(e);
    }
    constructor ( public deviceapprovalservice: DeviceApprovalService, public traceableConfigurationService: TraceableConfigurationService, public traceableconfigurationdomain: TraceableConfigurationDomain, public shopfloorexecutiondomain: ShopFloorExecutionDomain, public tipSharedService: TipSharedService ) {
        super( "tcDetail", traceableconfigurationdomain, traceableConfigurationService, tipSharedService );
        this.deviceapprovalservice = deviceapprovalservice;
        this.traceableconfigurationdomain = traceableconfigurationdomain;
        
       
        

        if (!this.domain.upperLevelsToApprove) {
            this.selectedUpperLevel = this.traceableconfigurationdomain.tcSelectedRow;
        } else {
            this.selectedUpperLevel = this.domain.upperLevelsToApprove[0];
        }

        this.deviceApproved = this.selectedUpperLevel.deviceApproved  == "T" ? true : false;
        this.isSerialized = this.selectedUpperLevel.ulSerialNumber ? true : false;
        this.approveDeviceHistoryButtonDisabled = this.deviceApproved ? false : true;
        this.isCheckOpenNC = true;
        this.isCheckClosedNonAcceptedDispoNC = true;
        this.preventMessageDeviceAppr = "";
        this.snSetupObj = null;
        this.deviceApprHistGridContainer = "deviceApprHistGridContainer";
        this.deviceApprHistGridData = [];
        this.upperLevelIndex = 0;
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.setWarningVisitedFlags();

        if ( !this.vari ) {
            
            this.subscribeToEventQueueService(this.domain, "LANGUAGE_READY", (event) => {
                     this.vari = this.dataService.returnLanguage();
                this.setApproveDeviceHistoryButtonLabel(this.deviceApproved);
            });
     

        } else {
            this.setApproveDeviceHistoryButtonLabel(this.deviceApproved);
        }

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
            this.deviceApproved = this.domain.upperLevelsToApprove[this.upperLevelIndex].deviceApproved  == "T" ? true : false;
            this.isSerialized = this.domain.upperLevelsToApprove[this.upperLevelIndex].ulSerialNumber ? true : false;
            this.approveDeviceHistoryButtonDisabled = this.deviceApproved ? false : true;
            this.selectedUpperLevel = this.domain.upperLevelsToApprove[this.upperLevelIndex];
            this.exceptionTxt = null;
        } else {
            if (!this.domain.upperLevelsToApprove) {
                this.domain.tcSelectedRow.deviceApproved = this.deviceApproved ? "T" : "F";
            }
            this.domain.finishedDeviceApproval = this.domain.deviceApprovalForCompletion;
            if (this.tipSharedService.stateInfoService.getCurrentState().includes("sfetraceableconfiguration")) {
                this.tipSharedService.uiRouter.stateService.go( 'app.shopfloorexecution.sfetraceableconfiguration.sfetcdetail' );
            } else {
                this.tipSharedService.uiRouter.stateService.go('app.traceableconfiguration.tcdetail');
            }
        }
    }

    // setBraodcasts() {
    //     this.$scope.$on('tip:logout', (event) => {
    //         this.removeOrAddListeners(false);
    //         var doLogout = this.cleanup("tip:logout");
    //         if ( angular.isUndefined(doLogout) ) {
    //             doLogout = true;
    //         }
    //         if (doLogout) {
    //             this.logout(true);
    //         } else {
    //             this.springlogout();
    //         }
    //     });
    // }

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
                this.warningMessageDeviceAppr = data.message;
                
                this.tipSharedService.messageDialogBoxAngularService.show(this.warningMessageDeviceAppr, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.snSetupObj = data.snSetup;
            }
        });
    }

    setApproveDeviceHistoryButtonLabel(deviceApproved) {
        if (deviceApproved) {
            this.approveDeviceHistoryButtonLabel = this.vari[0].DISAPPROVE_DEVICE_HISTORY;
        } else {
            this.approveDeviceHistoryButtonLabel = this.vari[0].APPROVE_DEVICE_HISTORY;
        }
    }

    onclickExceptions() {
        $log.info('onclickExceptions Onclick');
        let param = {
            "loginId":                     this.userData.loginId,
            "businessUnit":                this.userData.businessUnit,
            "masterBusinessUnit":          this.userData.masterBusinessUnit,
            "orderNum":                    this.selectedUpperLevel.workOrder,
            "partNumber":                  this.selectedUpperLevel.ulPartNumber,
            "serialNumber":                this.selectedUpperLevel.ulSerialNumber,
            "dateCode":                    this.selectedUpperLevel.ulDateCode,
            "heatCode":                    this.selectedUpperLevel.ulHeatCode,
            "lotCode":                     this.selectedUpperLevel.ulLotCode,
            // lotCode: this.tcdata.isSerialized? null : this.tcdata.ulLotCode,
            "traceCode":                   this.selectedUpperLevel.ulTraceCode,
            "inventoryItemNumber":         this.selectedUpperLevel.inventoryItemNumber,
            "checkException":              true,
            "useDeviceHistoryRecordsOnly": this.useDeviceHistoryRecordsOnly,
            // isSerialised : this.tcdata.isSerialized
            "isSerialised":                this.isSerialized,
            "ulsn":                        this.selectedUpperLevel.ulsn ? this.selectedUpperLevel.ulsn : 0
            // isCheckOpenNC: this.isCheckOpenNC,
            // isCheckClosedNonAcceptedDispoNC: this.isCheckClosedNonAcceptedDispoNC
        };
        this.deviceapprovalservice.getCheckDeviceApproval(param).subscribe(response =>{
            // private Boolean deviceHistoryExists;
            // private Boolean deviceApproved;
            // private Boolean isConfigComplete;
            this.exceptionResponse = response.results;
            this.exceptionTxt = response.results.join("\n");
            this.setWarningVisitedFlags();
            // $log.info('Exception Text:', this.exceptionTxt);
            this.approveDeviceHistoryButtonDisabled = !response.canApprove;
            this.displayWarning();
        });
        //this.exceptionTxt = '*** DEVICE HISTORY EXCEPTIONS WERE FOUND - CANNOT APPROVE ***';
    }

    onclickApproval() {
        $log.info('onclickApproval Onclick');
        let param = {
            "loginId":             this.userData.loginId,
            "businessUnit":        this.userData.businessUnit,
            "masterBusinessUnit":  this.userData.masterBusinessUnit,
            "orderNum":            this.selectedUpperLevel.workOrder,
            "partNumber":          this.selectedUpperLevel.ulPartNumber,
            "serialNumber":        this.selectedUpperLevel.ulSerialNumber,
            "dateCode":            this.selectedUpperLevel.ulDateCode,
            "heatCode":            this.selectedUpperLevel.ulHeatCode,
            "lotCode":             this.selectedUpperLevel.ulLotCode,
            // lotCode: this.tcdata.isSerialized? null :  this.tcdata.ulLotCode,
            "traceCode":           this.selectedUpperLevel.ulTraceCode,
            "inventoryItemNumber": this.selectedUpperLevel.inventoryItemNumber,
            "approved":            !this.deviceApproved,
            "ulsn":                this.selectedUpperLevel.ulsn ? this.selectedUpperLevel.ulsn : 0
        };
        this.deviceapprovalservice.getapproveDeviceApproval(param).subscribe(response => {
            this.deviceApproved = !this.deviceApproved;
            this.exceptionTxt = response.results.join("\n");
            this.selectedUpperLevel.deviceApproved = this.deviceApproved === true ? "T" : "F";
            this.setApproveDeviceHistoryButtonLabel(this.deviceApproved);
            if (!this.deviceApproved) {
                this.approveDeviceHistoryButtonDisabled = true;
            }
            this.domain.listRefreshForDetail = true;
        });
    }

    onclickDone() {
        this.nextUpperLevel();
    }

    onclickClear() {
        $log.info('onclickClear Onclick');
        this.exceptionTxt = '';
    }

    displayWarning() {
        this.warningMessageYesNo = "";
        this.preventMessageDeviceAppr = "";
        this.manageWarningOrExceptions();
        if (this.warningMessageYesNo) {
            //angular.element("#warningYesNoModalDeviceAppr").modal("show");
            ($(this.warningYesNoModalDeviceAppr.nativeElement) as any).modal('show');
            
        } else if (this.preventMessageDeviceAppr) {
            //angular.element("#preventModalDeviceAppr").modal('show');
            ($(this.preventModalDeviceAppr.nativeElement) as any).modal('show');
        }
    }

    manageWarningOrExceptions() {
        if (this.exceptionTxt.includes("Cannot perform Device Approval on a Configuration where the Part Number is on Hold") && !this.hasItemMasterWarningVisited) {
            this.warningMessageYesNo = this.vari[0].DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING;
            return;
        } else if (this.exceptionTxt.includes("OPEN NONCONFORMANCE") && !this.hasOpenNcWarningVisited) {
            if (this.snSetupObj.allowDevApprOpenNc == "M") {
                this.warningMessageYesNo = this.vari[0].OPEN_NONCONFORMACE_DEVICE_APPR_WARNING;
                return;
            } else if (this.snSetupObj.allowDevApprOpenNc == "P") {
                this.preventMessageDeviceAppr = this.vari[0].OPEN_NONCONFORMACE_DEVICE_APPR_EXCEPTION;
                return;
            }
        } else if (this.exceptionTxt.includes("UNACCEPTABLE NC DISPOSITION") && !this.hasUnacceptedNcDispWarningVisited) {
            if (this.snSetupObj.allowDevApprOpenNc == "M") {
                this.warningMessageYesNo = this.vari[0].UNACCEPTABLE_NC_DISPOSITION_WARNING;
                return;
            } else if (this.snSetupObj.allowDevApprOpenNc == "P") {
                this.preventMessageDeviceAppr = this.vari[0].UNACCEPTABLE_NC_DISPOSITION_EXCEPTION;
                return;
            }
        } else if (this.exceptionTxt.includes("POTENTIAL EXCEPTION [UNACCEPTABLE RECEIVER DISPOSITION]") && !this.hasUnacceptedRecDispWarningVisited) {
            this.warningMessageYesNo = this.vari[0].UNACCEPTABLE_RECEIVER_DISPOSITION_WARNING;
            return;
        } else if (this.exceptionTxt.includes("POTENTIAL EXCEPTION [UNACCEPTABLE IN-PROCESS DISPOSITION]") && !this.hasUnacceptedIpDispWarningVisited) {
            this.warningMessageYesNo = this.vari[0].UNACCEPTABLE_IP_INSPECTION_DISPOSITION_WARNING;
            return;
        }
    }

    warningClickYes() {
        if (this.warningMessageYesNo == this.vari[0].DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING) {
            this.itemMasterControlForm.loadComponent().then(element=>{
                element.showFindForm(this.ulPartNumber, null, false);
            })
            this.hasItemMasterWarningVisited = true;
        } else if (this.warningMessageYesNo == this.vari[0].OPEN_NONCONFORMACE_DEVICE_APPR_WARNING) {
            this.removeMessageFromException("OPEN NONCONFORMANCE");
            this.removeMessageFromException("Resp");
            // this.removeMessageFromException("EMPTY")
            this.exceptionTxt = this.exceptionResponse.join("\n");
            this.approveDeviceHistoryButtonDisabled = !this.checkIfNoExceptionsInTextArea();
            this.hasOpenNcWarningVisited = true;
        } else if (this.warningMessageYesNo == this.vari[0].UNACCEPTABLE_NC_DISPOSITION_WARNING) {
            this.removeMessageFromException("UNACCEPTABLE NC DISPOSITION");
            this.removeMessageFromException("Disposition");
            // this.removeMessageFromException("EMPTY")
            this.exceptionTxt = this.exceptionResponse.join("\n");
            this.approveDeviceHistoryButtonDisabled = !this.checkIfNoExceptionsInTextArea();
            this.hasUnacceptedNcDispWarningVisited = true;
        } else if (this.warningMessageYesNo == this.vari[0].UNACCEPTABLE_RECEIVER_DISPOSITION_WARNING) {
            this.removeMessageFromException("POTENTIAL EXCEPTION [UNACCEPTABLE RECEIVER DISPOSITION]");
            this.removeMessageFromException("RI");
            // this.removeMessageFromException("EMPTY")
            this.exceptionTxt = this.exceptionResponse.join("\n");
            this.approveDeviceHistoryButtonDisabled = !this.checkIfNoExceptionsInTextArea();
            this.hasUnacceptedNcDispWarningVisited = true;
        } else if (this.warningMessageYesNo == this.vari[0].UNACCEPTABLE_IP_INSPECTION_DISPOSITION_WARNING) {
            this.removeMessageFromException("POTENTIAL EXCEPTION [UNACCEPTABLE IN-PROCESS DISPOSITION]");
            this.removeMessageFromException("IP");
            // this.removeMessageFromException("EMPTY")
            this.exceptionTxt = this.exceptionResponse.join("\n");
            this.approveDeviceHistoryButtonDisabled = !this.checkIfNoExceptionsInTextArea();
            this.hasUnacceptedIpDispWarningVisited = true;
        }
       
        ($(this.warningYesNoModalDeviceAppr.nativeElement) as any).modal('hide');
        if (this.warningMessageYesNo != this.vari[0].DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING) {
            this.displayWarning();
        }
    }

    warningClickNo() {
        if (this.warningMessageYesNo == this.vari[0].DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING) {
            this.hasItemMasterWarningVisited = true;
        } else if (this.warningMessageYesNo == this.vari[0].OPEN_NONCONFORMACE_DEVICE_APPR_WARNING) {
            this.hasOpenNcWarningVisited = true;
        } else if (this.warningMessageYesNo == this.vari[0].UNACCEPTABLE_NC_DISPOSITION_WARNING) {
            this.hasUnacceptedNcDispWarningVisited = true;
        } else if (this.warningMessageYesNo == this.vari[0].UNACCEPTABLE_RECEIVER_DISPOSITION_WARNING) {
            this.hasUnacceptedRecDispWarningVisited = true;
        } else if (this.warningMessageYesNo == this.vari[0].UNACCEPTABLE_IP_INSPECTION_DISPOSITION_WARNING) {
            this.hasUnacceptedIpDispWarningVisited = true;
        }
    
        ($(this.warningYesNoModalDeviceAppr.nativeElement) as any).modal('hide');
        this.displayWarning();
    }

    preventMessageClickOk() {
        if (this.preventMessageDeviceAppr == this.vari[0].DEVICE_APPROVAL_ITEM_MASTER_HOLD_WARNING) {
            this.hasItemMasterWarningVisited = true;
        } else if (this.preventMessageDeviceAppr == this.vari[0].OPEN_NONCONFORMACE_DEVICE_APPR_EXCEPTION) {
            this.hasOpenNcWarningVisited = true;
        } else if (this.preventMessageDeviceAppr == this.vari[0].UNACCEPTABLE_NC_DISPOSITION_EXCEPTION) {
            this.hasUnacceptedNcDispWarningVisited = true;
        }
       
        ($(this.preventModalDeviceAppr.nativeElement) as any).modal('hide');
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
        gridConfig.columns = this.deviceapprovalservice.getDeviceApprHistGridColumns( this.vari[0] );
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
        //     getToolBarConfig(e, self, self.sfeOperationQuickGridContainer, self.sfeOperationQuickListGenericName, self.gridConfigList, self.vari[0]);
        // }
        return gridConfig;
    }

    openDeviceApprHistoryModal() {
        let params = {
            "ulsn":         this.selectedUpperLevel.ulsn,
            "businessUnit": this.userData.businessUnit
        };
        this.deviceapprovalservice.getSnUpperLevelHistory(params).subscribe(data =>{
            if (data.message) {
                this.warningMessageDeviceAppr = data.message;
              
               ($(this.warningModalDeviceAppr.nativeElement) as any).modal('show');
            } else {
                
                ($(this.upperLevelHistoryModal.nativeElement) as any).modal('show');
                this.deviceApprHistGridConfig = this.getDeviceApprHistGridConfig();
                this.deviceApprHistGridData = data.snUpperLevelHistList;
            }
        });
    }
}


