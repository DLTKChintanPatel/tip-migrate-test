import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import $log from 'hlog';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { PurchasingDetailCommonController } from "./purchasingDetailCommon.controller";
import { PurchasingDetailDomain } from "./purchasingDetail.domain";
import { PurchasingDetailService } from "./purchasingDetail.service";
import { TabInfo } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { MessageDialogBoxAngularService } from "../../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { TipAttachmentBarComponent } from "../../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import lodash from "lodash";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { GridHelper } from "../../../tipBasicComponents/grid/gridHelper.util";
import { MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";
import { TipInfoDrilldownComponent } from "../../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";

@Component({
    selector: 'purchasing-detail',
    templateUrl: './purchasingDetail.html',
})

export class PurchasingDetail extends PurchasingDetailCommonController implements OnInit, OnDestroy, AfterViewInit{
    purchasingDetailService: PurchasingDetailService;
    dataService: DataService;
    domain: PurchasingDetailDomain;
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    uiRouter: UIRouter;
    vari: any[];

    hasOracleInterface: boolean;

    poAuditGridContainer: string;
    poAuditGenericName: string;
    poAuditGridData: any[];
    poAuditGridConfig: any;
    currentShipmentIndex: number;
    purchaseData: any;
    gridViewDataGrid: any;
    @ViewChild(GridComponent) dataGrid: GridComponent;

    @ViewChild('warnPoInspRequired', { static: false }) warnPoInspRequired: ElementRef;

    @ViewChild('warnPoInspRequiredPreviewCrit', { static: false }) warnPoInspRequiredPreviewCrit: ElementRef;

    @ViewChild('poAuditTrailModal', { static: false }) poAuditTrailModal: ElementRef;

    gridHelper: GridHelper;

    infoDrillDown: LazyLoadedChildHelper<TipInfoDrilldownComponent> = new LazyLoadedChildHelper();
    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.infoDrillDown.componentSetter(element);
    }

    constructor(purchasingDetailService: PurchasingDetailService, dataService: DataService, purchasingDetailDomain: PurchasingDetailDomain,
                messageDialogBoxAngularService: MessageDialogBoxAngularService, uiRouter: UIRouter, tipSharedService: TipSharedService) {
        super("purchasingDetail", dataService, uiRouter, purchasingDetailDomain, tipSharedService, purchasingDetailService);
        
        this.purchasingDetailService = purchasingDetailService;
        this.dataService = dataService;
        this.domain = purchasingDetailDomain;
        this.messageDialogBoxAngularService = messageDialogBoxAngularService;
        this.uiRouter = uiRouter;
        this.vari = this.dataService.languageObject;

        //this.hasOracleInterface = true;

        this.poAuditGridContainer = this.enums.PO_AUDIT_GRID_CONTAINER;
        this.poAuditGenericName = this.enums.PO_AUDIT_GENERIC_NAME;
        this.poAuditGridData = [];
      

        this.currentShipmentIndex = 0;
        this.purchaseData = this.purchasingDetailService.purchaseData;

        //this.gridViewDataGrid = this.purchasingDetailService.gridViewDataGrid; //No use

        this.purchasingDetailService.allAttachmentBarSettings = [];

        let self = this;
        this.subscribeToEventQueueService(this.domain, 'UPDATE_LANG', function() {
            self.vari = self.dataService.returnLanguage();
            self.purchasingDetailService.vari = self.vari;
        });

        this.purchasingDetailService.shipFirst = false;
        this.purchasingDetailService.shipPrev = false;
        this.purchasingDetailService.shipNext = false;
        this.purchasingDetailService.shipLast = false;
        this.purchasingDetailService.canDelete = false;
        this.purchasingDetailService.canSave = false;
        if (this.hasOracleInterface == null || this.hasOracleInterface == undefined) {
            for (var i = 0; i < this.userData.interfaceProfileListForCurrentBU.length; i++) {
                if (this.userData.interfaceProfileListForCurrentBU[i].interfaceDbType == 'Oracle') {
                    this.hasOracleInterface = true;
                }
            }
        }
        if (this.hasOracleInterface == null || this.hasOracleInterface == undefined) {
            this.hasOracleInterface = false;
        }
        
    }

    ngAfterViewInit(): void {
        this.gridHelper = new GridHelper(this.dataService, this.poAuditGridContainer, this.poAuditGenericName, this.dataGrid.getGridInstance());
        this.poAuditGridConfig = this.getPoAuditGridConfig();

        
    }

    ngOnInit(): void {
        super.onInit();

        if (!this.userData.menuAccessMap.RIfrmRiPoLineItem2) {
            this.purchasingDetailService.userCanEdit = false;
            this.warningMessage = "You are not authorized to access Purchasing Detail";
            this.uiRouter.stateService.go('error', { "data": this.warningMessage });
        } else {
            if (this.purchasingDetailService.origPoLine && this.purchasingDetailService.origPoLine.businessUnit !== this.userData.businessUnit) {
                this.setUserCanEditWithCBUMenuAccess(this.purchasingDetailService.origPoLine);
            } else {
                this.purchasingDetailService.userCanEdit = this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType == "E";
            }
            if (this.userData.menuAccessMap.RIfrmRiPoLineItem2) {
                $log.info("RIfrmRiPoLineItem2: " + this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType);
            }
            if (this.purchasingDetailService.currentPOLine && this.purchasingDetailService.currentPOLine.shipments) {
                $log.info("shipments: " + this.purchasingDetailService.currentPOLine.shipments.length);
                if (this.purchasingDetailService.currentPOLine.shipments.length > 0) {
                    this.moveToFirstShipment();
                }
            }

            this.purchasingDetailService.canDelete = this.purchasingDetailService.userCanEdit;
        }
        
        console.log('test: ',this.purchasingDetailService.canDelete, this.purchasingDetailService.canSave, this.purchasingDetailService.userCanEdit);
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    moveToFirstShipment() {
        this.purchasingDetailService.shipIndex = 0;
        this.purchasingDetailService.shipFirst = false;
        this.purchasingDetailService.shipPrev = false;
        if (this.purchasingDetailService.shipLastIdx > 0) {
            this.purchasingDetailService.shipNext = true;
            this.purchasingDetailService.shipLast = true;
        } else {
            this.purchasingDetailService.shipNext = false;
            this.purchasingDetailService.shipLast = false;
        }
    }

    needToSaveOrCancel() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    moveToFirst() {
        if (!this.purchasingDetailService.canSave) {
            this.purchasingDetailService.opLineIndex = 0;
            this.selectPOLine(this.purchasingDetailService.sortedFilteredGpoLineList[this.purchasingDetailService.opLineIndex]);
        } else {
            this.needToSaveOrCancel();
        }
    }

    movePrev() {
        if (!this.purchasingDetailService.canSave) {
            if (this.purchasingDetailService.opLineIndex > 0) {
                this.purchasingDetailService.opLineIndex--;
            }
            this.selectPOLine(this.purchasingDetailService.sortedFilteredGpoLineList[this.purchasingDetailService.opLineIndex]);
        } else {
            this.needToSaveOrCancel();
        }
    }

    moveNext() {
        if (!this.purchasingDetailService.canSave) {
            if (this.purchasingDetailService.opLineIndex < this.purchasingDetailService.sortedFilteredGpoLineList.length - 1) {
                this.purchasingDetailService.opLineIndex++;
            }
            this.selectPOLine(this.purchasingDetailService.sortedFilteredGpoLineList[this.purchasingDetailService.opLineIndex]);
        } else {
            this.needToSaveOrCancel();
        }
    }

    moveToLast() {
        if (!this.purchasingDetailService.canSave) {
            this.purchasingDetailService.opLineIndex = this.purchasingDetailService.sortedFilteredGpoLineList.length - 1;
            this.selectPOLine(this.purchasingDetailService.sortedFilteredGpoLineList[this.purchasingDetailService.opLineIndex]);
        } else {
            this.needToSaveOrCancel();
        }
    }

    allowPrev() {
        return this.purchasingDetailService.sortedFilteredGpoLineList && this.purchasingDetailService.sortedFilteredGpoLineList.length && this.purchasingDetailService.opLineIndex > 0;
    }

    allowNext() {
        return this.purchasingDetailService.sortedFilteredGpoLineList && this.purchasingDetailService.sortedFilteredGpoLineList.length && this.purchasingDetailService.opLineIndex < (this.purchasingDetailService.sortedFilteredGpoLineList.length - 1);
    }
    
    cancelPO() {
        // cancelAttachmentBars(this.purchasingDetailService.allAttachmentBarSettings).then(() => {
        //     this.purchasingDetailService.canSave = false;
        //     angular.merge(this.purchasingDetailService.currentPOLine, this.purchasingDetailService.origPoLine);
        //     this.selectPOLine(this.purchasingDetailService.currentPOLine);
        // });
        TipAttachmentBarComponent.cancelAttachmentBars(this.purchasingDetailService.allAttachmentBarSettings).then(() => {
            this.purchasingDetailService.canSave = false;
            lodash.merge(this.purchasingDetailService.currentPOLine, this.purchasingDetailService.origPoLine);
            this.selectPOLine(this.purchasingDetailService.currentPOLine);
        });
    }

    savePO() {
        var self = this;
        TipAttachmentBarComponent.saveAttachmentBars(this.purchasingDetailService.allAttachmentBarSettings).then(() => {
            $log.info("savePO");
            // is a save actually needed?
            if (self.purchasingDetailService.currentPOLine.routeCode !== self.purchasingDetailService.newRouteCode ||
                self.purchasingDetailService.TFtoBoolean(self.purchasingDetailService.currentPOLine.inspRequired) !== self.purchasingDetailService.newInspRequired ||
                self.purchasingDetailService.currentPOLine.poLineNotes !== self.purchasingDetailService.origPoLineNotes ||
                self.purchasingDetailService.TFtoBoolean(self.purchasingDetailService.currentPOLine.isAttachmentRevised) ||
                self.purchasingDetailService.currentPOLine.planningStatus !== self.purchasingDetailService.newPlanningStatus ||
                self.purchasingDetailService.AStatusToBoolean(self.purchasingDetailService.currentPOLine.rStatus) !== self.purchasingDetailService.activeStatusToggle) {
                var params = this.purchasingDetailService.getParamBase();
                $log.info("loginId: " + params.loginId);
                var updateRecord =
                {
                    "rStatus":          self.purchasingDetailService.BooleanToAStatus(self.purchasingDetailService.activeStatusToggle),
                    "poNumber":         self.purchasingDetailService.currentPOLine.poNumber,
                    "poLine":           self.purchasingDetailService.currentPOLine.poLine,
                    "releaseNumber":    self.purchasingDetailService.currentPOLine.releaseNumber,
                    "businessUnit":     self.purchasingDetailService.currentPOLine.businessUnit,
                    "routeCode":        self.purchasingDetailService.currentPOLine.routeCode,
                    "planningStatus":   self.purchasingDetailService.currentPOLine.planningStatus,
                    "inspRequired":     self.purchasingDetailService.currentPOLine.inspRequired,
                    "poLineStatus":     self.purchasingDetailService.currentPOLine.poLineStatus,
                    "hostOrganization": self.purchasingDetailService.currentPOLine.hostOrganization,
                    "revision":         self.purchasingDetailService.currentPOLine.revision
                };
                params.purchasingDetailRecord = updateRecord;
                params.activateOutboundPoRouting = this.userData.businessUnitObj.activateOutboundPoRouting;
                params.newRouteCode = self.purchasingDetailService.newRouteCode;
                params.newPlanningStatus = self.purchasingDetailService.newPlanningStatus;
                var inspectionRequiredString = "";
                if (!(self.purchasingDetailService.newInspRequired == null)) {
                    if (self.purchasingDetailService.newInspRequired) {
                        inspectionRequiredString = "T";
                    } else {
                        inspectionRequiredString = "F";
                    }
                }

                params.newInspRequired = inspectionRequiredString;
                params.rStatusNeedsUpdate = (self.purchasingDetailService.AStatusToBoolean(self.purchasingDetailService.currentPOLine.rStatus) !== self.purchasingDetailService.activeStatusToggle);//maybe not needed
                $log.info("activeStatusValue = " + params.activeStatusValue);
                params.purchaseNotesMtsn = self.purchasingDetailService.currentPOLine.purchaseNotesMtsn;
                $log.info("PurchaseNoteMtsn: " + params.purchaseNotesMtsn);
                params.purchaseNotes = self.purchasingDetailService.currentPOLine.poLineNotes;
                $log.info("purchaseNotes: " + params.purchaseNotes);
                params.purchaseNotesChanged = (self.purchasingDetailService.currentPOLine.poLineNotes !== self.purchasingDetailService.origPoLineNotes);
                $log.info("purchaseNotesChanged: " + params.purchaseNotesChanged);
                params.attachmentGrp = self.purchasingDetailService.currentPOLine.attachmentGrp;
                params.isAttachmentRevised = self.purchasingDetailService.currentPOLine.isAttachmentRevised;
                this.purchasingDetailService.updatePD(params);
                if (params.rStatusNeedsUpdate) {
                    params.rStatusNeedsUpdate = false;
                }
            }
            self.purchasingDetailService.canSave = false;
        });
    }


    // needUpdate(source) {
    //     $log.info('needUpdate: ' + source);
    //     if ( this.purchasingDetailService.userCanEdit ) {
    //         this.purchasingDetailService.canSave = true;
    //     } else {
    //         this.purchasingDetailService.canSave = false;
    //     }
    //     $log.info("canSave: " + this.purchasingDetailService.canSave);
    // }
    
    showWarnPoInspRequired() {
        ($(this.warnPoInspRequired.nativeElement) as any).modal('show');
    }

    hideWarnPoInspRequired() {
        ($(this.warnPoInspRequired.nativeElement) as any).modal('hide');
    }

    inspReqClick() {
        if (this.purchasingDetailService.riSetupData.poInspRequiredValidate == 'M') {
            this.warningMessage = this.vari[0].CONFIRM_INSP_REQUIRED;
            this.showWarnPoInspRequired();
            
        }
    }

    clickWarningYes () {
        this.purchasingDetailService.newInspRequired = true;
        this.hideWarnPoInspRequired();
    }

    clickWarningNo () {
        //this.purchasingDetailService.newInspRequired = false;
        this.hideWarnPoInspRequired();
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deletePO();
                }
            });
    }

    deletePO() {
        let params = {
            "poNumber":      this.purchasingDetailService.currentPOLine.poNumber,
            "releaseNumber": this.purchasingDetailService.currentPOLine.releaseNumber,
            "poLine":        this.purchasingDetailService.currentPOLine.poLine,
            "businessUnit":  this.purchasingDetailService.currentPOLine.businessUnit
        };
        this.purchasingDetailService.deletePO(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.uiRouter.stateService.go('error', { "data": this.warningMessage });
            } else {
                this.removePO();
            }
        });
    }

    viewReactivateButton() {
        let canReactivate = false;
        if ( (this.purchasingDetailService.userCanEdit)
            && (this.purchasingDetailService.currentPOLine)
            && (this.purchasingDetailService.currentPOLine.businessUnit == this.userData.businessUnit)
            && (this.purchasingDetailService.currentPOLine.rstatus == 'I')
        ) {
            canReactivate = true;
        }
        return canReactivate;
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PURCHASING_DETAIL);
        this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivatePO();
                }
            });
    }

    reactivatePO() {
        let params = {
            "poNumber":      this.purchasingDetailService.currentPOLine.poNumber,
            "releaseNumber": this.purchasingDetailService.currentPOLine.releaseNumber,
            "poLine":        this.purchasingDetailService.currentPOLine.poLine,
            "businessUnit":  this.purchasingDetailService.currentPOLine.businessUnit
        };
        this.purchasingDetailService.reactivatePO(params).subscribe(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.uiRouter.stateService.go('error', { "data": this.warningMessage });
            } else {
                this.removePO();
            }
        });
    }

    removePO () {
        this.purchasingDetailService.poLineList.splice(this.purchasingDetailService.poLineList.indexOf(this.purchasingDetailService.currentPOLine), 1);
        if (this.purchasingDetailService.opLineIndex == null) {
            this.purchasingDetailService.opLineIndex = 0;
        }
        if (this.purchasingDetailService.sortedFilteredGpoLineList.length > 0) {
            if (this.purchasingDetailService.opLineIndex > 0) {
                this.purchasingDetailService.opLineIndex -= 1;
            } else {
                //if (this.$state.current.name.indexOf('gridview') == -1) {
                if(this.tipSharedService.rootScope.currentState.indexOf('gridview') == -1) {
                    this.purchasingDetailService.sortedFilteredGpoLineList.splice(0, 1);
                }
            }
            this.domain.dispatchEvent('RECORD_DELETED');
            let rowData = this.purchasingDetailService.sortedFilteredGpoLineList[this.purchasingDetailService.opLineIndex];
            this.purchasingDetailService.opLineIndex = this.purchasingDetailService.sortedFilteredGpoLineList.indexOf(rowData);
            this.purchasingDetailService.purchaseData.poNumber = rowData.poNumber;
            this.purchasingDetailService.purchaseData.releaseNumber = rowData.releaseNumber;
            this.purchasingDetailService.purchaseData.poLine = rowData.poLine;
            //this.purchasingDetailService.purchaseData.shipmentNumber = rowData.shipmentNumber;
            this.purchasingDetailService.purchaseData.businessUnit = rowData.businessUnit;
            this.getPurchaseLineData(rowData);
            this.purchasingDetailService.origPoLine = lodash.cloneDeep(rowData);
            this.purchasingDetailService.currentPOLine = rowData;
            //if (this.$state.current.name.indexOf('gridview') != -1) {
            if(this.tipSharedService.rootScope.currentState.indexOf('gridview') == -1) {
                this.gridViewDataGrid.getGridInstance('gridViewContainer').selectRows(rowData, false);
            }
        } else {
            this.purchasingDetailService.opLineIndex = 0;
            this.purchasingDetailService.purchaseData.poNumber = null;
            this.purchasingDetailService.purchaseData.releaseNumber = null;
            this.purchasingDetailService.purchaseData.poLine = null;
            //this.purchasingDetailService.purchaseData.shipmentNumber = null;
            this.purchasingDetailService.purchaseData.businessUnit = null;
            this.purchasingDetailService.origPoLine = null;
            this.purchasingDetailService.currentPOLine = null;
        }
    }
    

    downloadReport () {
        $log.info( "downloadReport" );
    }

    showWarnPoInspRequiredPreviewCrit() {
        ($(this.warnPoInspRequiredPreviewCrit.nativeElement) as any).modal('show');
    }

    hideWarnPoInspRequiredPreviewCrit() {
        ($(this.warnPoInspRequiredPreviewCrit.nativeElement) as any).modal('hide');
    }

    //Inspection plan is a report
    getInspectionPlan() {
        if (this.purchasingDetailService.currentPOLine.inspRequired == 'F') {
            this.warningMessage = this.vari[0].NO_PO_PREVIEW_CRITERIA;
            this.showWarnPoInspRequiredPreviewCrit();
        } else {
            let params = {
                "businessUnit": this.purchasingDetailService.currentPOLine.businessUnit,
                "partNumber":   this.purchasingDetailService.currentPOLine.partNumber,
                "partRevision": this.purchasingDetailService.currentPOLine.partRevision,
                "poNumber":     this.purchasingDetailService.currentPOLine.poNumber,
                "poLine":       this.purchasingDetailService.currentPOLine.poLine,
                "supplier":     this.purchasingDetailService.currentPOLine.supplier,
                "siteCode":     this.purchasingDetailService.currentPOLine.siteCode,
                "commodity":    this.purchasingDetailService.currentPOLine.commodityCode,
                "partGroup":    this.purchasingDetailService.currentPOLine.partGroup
            };
            this.purchasingDetailService.getInspectionPlans(params).subscribe(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.uiRouter.stateService.go('error', { "data": this.warningMessage });
                } else {
                    //TODO: show inspection plan report using InspectionPlanDTO from InspectionPlanResponseDTO!
                    //  critCode;
                    //  critDesc;
                    //  critType;
                    //  critRev;
                    //  skillLevel;
                    //  planCode;  //method
                    //  aql;
                    //  sampleSize;
                    //  measurementReq;
                    //  manufacturer;
                    //  instMtsn;
                    //  receiverNum;
                    //plus these below from
                    //  this.purchasingDetailService.currentPOLine.partNumber
                    //  this.purchasingDetailService.currentPOLine.partRevision
                    //  this.purchasingDetailService.currentPOLine.poNumber
                    //  his.purchasingDetailService.currentPOLine.poLine
                    //  this.purchasingDetailService.currentPOLine.commodityCode
                    //  this.purchasingDetailService.currentPOLine.supplier
                    //  this.purchasingDetailService.currentPOLine.siteCode
                    //  this.purchasingDetailService.currentPOLine.poLineNotes
                    //  this.purchasingDetailService.currentPOLine's attachment filename
                }
            });

            $log.info( "downloadReport" );
        }
    }

    clickInspPlanWarningYes () {
        this.hideWarnPoInspRequiredPreviewCrit();
    }

    showPoAuditTrailModal() {
        ($(this.poAuditTrailModal.nativeElement) as any).modal('show');
    }

    hidePoAuditTrailModal() {
        ($(this.poAuditTrailModal.nativeElement) as any).modal('hide');
    }

    displayAuditTrail() {
        if (this.purchasingDetailService.currentPOLine) {
            let params = {
                "businessUnit":  this.purchasingDetailService.currentPOLine.businessUnit ? this.purchasingDetailService.currentPOLine.businessUnit : this.userData.businessUnit,
                "poNumber":      this.purchasingDetailService.currentPOLine.poNumber,
                "releaseNumber": this.purchasingDetailService.currentPOLine.releaseNumber,
                "poLine":        this.purchasingDetailService.currentPOLine.poLine
            };
            this.purchasingDetailService.getPoAuditTrail(params).subscribe(result => {
                let data = result;
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.uiRouter.stateService.go('error', { "data": this.warningMessage });
                } else {
                    this.poAuditGridData = data.auditTrail;
                    this.dataGrid.getGridInstance().refresh();
                    this.showPoAuditTrailModal();
                }
            });
        }
    }

    getPoAuditGridConfig() {
        let self = this;
        //Load default config from Grid Component
        let gridConfig = GridComponent.getGridDefaultConfig(this.poAuditGridContainer);
        gridConfig.columns = self.purchasingDetailService.getPoAuditTrailListGridColumns(self.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.allowColumnReordering = true;
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.grouping = {
            "autoExpandAll": false
        };
        gridConfig.groupPanel = {
            "visible": false
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 250;
        gridConfig.width = "100%";
        // gridConfig.bindingOptions = {
        //     "dataSource": 'vm.results',
        // };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = this.dataGrid.getGridInstance();
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows(this.poAuditGridData[0], false);
            }
        };
        // gridConfig.stateStoring = initGridStateStoring( this, this.poAuditGridContainer, this.poAuditGenericName );
        // gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e,
        //     this,
        //     this.poAuditGridContainer,
        //     this.poAuditGenericName,
        //     this.gridConfigList,
        //     this.vari[0]);

        gridConfig.stateStoring = this.gridHelper.initGridStateStoring();
        gridConfig.toolbar = this.gridHelper.getToolBarConfig(gridConfig.columns);

        return gridConfig;
    }

    // cleanup ( eventType, event ) {
    //     $log.info( "cleanup eventType =" + eventType );
    //     var doLogout = true;
    //     switch ( eventType ) {
    //         case "stateChange":
    //             super.cleanup();
    //             $log.info( "goingtostate=", super.getGoingToState() );
    //             if (this.purchasingDetailService.canSave) {
    //                 event.preventDefault();
    //                 let warningMessage = this.vari[0].SAVE_DATA_WARNING;
    //                 this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    //             }
    //             doLogout = false;
    //             break;
    //     }
    //     return doLogout;
    // }

    getCurrentSelectedPoLineRecords() {
        let dataGrid = this.dataGrid.getGridInstance();
        let poLineList = [];
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            for (let dataIndex = 0; dataIndex < keys.length; dataIndex++) {
                let poLine = {
                    "poNumber":          keys[dataIndex].poNumber,
                    "poLine":            keys[dataIndex].poLine,
                    "releaseNumber":     keys[dataIndex].releaseNumber,
                    "businessUnit":      keys[dataIndex].businessUnit,
                    "routeCode":         keys[dataIndex].routeCode,
                    "inspRequired":      keys[dataIndex].inspRequired,
                    "poLineStatus":      keys[dataIndex].poLineStatus,
                    "hostOrganization":  keys[dataIndex].hostOrganization,
                    "revision":          keys[dataIndex].revision,
                    "transactionStatus": keys[dataIndex].transactionStatus,
                };
                poLineList.push(poLine);
            }
        } else if (this.purchasingDetailService.currentPOLine && this.purchasingDetailService.currentPOLine.poNumber) {
            let poLine = {
                "poNumber":          this.purchasingDetailService.currentPOLine.poNumber,
                "poLine":            this.purchasingDetailService.currentPOLine.poLine,
                "releaseNumber":     this.purchasingDetailService.currentPOLine.releaseNumber,
                "businessUnit":      this.purchasingDetailService.currentPOLine.businessUnit,
                "routeCode":         this.purchasingDetailService.currentPOLine.routeCode,
                "inspRequired":      this.purchasingDetailService.currentPOLine.inspRequired,
                "poLineStatus":      this.purchasingDetailService.currentPOLine.poLineStatus,
                "hostOrganization":  this.purchasingDetailService.currentPOLine.hostOrganization,
                "revision":          this.purchasingDetailService.currentPOLine.revision,
                "transactionStatus": this.purchasingDetailService.currentPOLine.transactionStatus,
            };
            poLineList.push(poLine);
        }
        return poLineList;
    }

    reprocessPoLineAllowed() {
        const poLineList = this.getCurrentSelectedPoLineRecords();
        return poLineList.length && (poLineList.filter(row => row.transactionStatus == 'C').length == poLineList.length);
    }

    poLineEquals(poLine1, poLine2) {
        if (!poLine1 || !poLine2) return false;
        return poLine1.poNumber == poLine2.poNumber
            && poLine1.poLine == poLine2.poLine
            && poLine1.releaseNumber == poLine2.releaseNumber
            && poLine1.businessUnit == poLine2.businessUnit;
    }

  

    reprocessPoLine() {
        const poLineList = this.getCurrentSelectedPoLineRecords();

        if (poLineList && poLineList.length) {
            let params = {
                "purchasingDetailRecords": poLineList,
                "businessUnit":            this.userData.businessUnit,
                "loginId":                 this.userData.loginId,
            };
            this.purchasingDetailService
                .reprocessPoLineItemRecords(params)
                .subscribe(data => {
                    if (data.message) {
                        this.purchasingDetailService.warningMessage = this.getVariMessage(data.message);
                        this.messageDialogBoxAngularService.show(this.warningMessage, MESSAGE_DIALOG_BOX.OK);
                    } else if (data.purchasingDetailList && data.purchasingDetailList.length) {
                        this.purchasingDetailService.currentPOLine.transactionStatus = 'R';
                        this.purchasingDetailService.origPoLine.transactionStatus = 'R';
                        if (this.purchasingDetailService.poLineList && this.purchasingDetailService.poLineList.length) {
                            this.purchasingDetailService.poLineList.forEach(poLine1 => {
                                data.purchasingDetailList.forEach(poLine2 => {
                                    if (this.poLineEquals(poLine1, poLine2)) {
                                        poLine1.revision = poLine2.revision;
                                        poLine1.whoModified = poLine2.whoModified;
                                        poLine1.dateModified = poLine2.dateModified;
                                        poLine1.transactionStatus = poLine2.transactionStatus;
                                    }
                                });
                            });
                            if (this.purchasingDetailService.currentPOLine) {
                                data.purchasingDetailList.forEach(poLine2 => {
                                    if (this.poLineEquals(this.purchasingDetailService.currentPOLine, poLine2)) {
                                        this.purchasingDetailService.currentPOLine.revision = poLine2.revision;
                                        this.purchasingDetailService.currentPOLine.whoModified = poLine2.whoModified;
                                        this.purchasingDetailService.currentPOLine.dateModified = poLine2.dateModified;
                                        this.purchasingDetailService.currentPOLine.transactionStatus = poLine2.transactionStatus;
                                    }
                                });
                            }
                            if (this.purchasingDetailService.origPoLine) {
                                data.purchasingDetailList.forEach(poLine2 => {
                                    if (this.poLineEquals(this.purchasingDetailService.origPoLine, poLine2)) {
                                        this.purchasingDetailService.origPoLine.revision = poLine2.revision;
                                        this.purchasingDetailService.origPoLine.whoModified = poLine2.whoModified;
                                        this.purchasingDetailService.origPoLine.dateModified = poLine2.dateModified;
                                        this.purchasingDetailService.origPoLine.transactionStatus = poLine2.transactionStatus;
                                    }
                                });
                            }
                        }
                    }
                });
        }
    }

    // getPurchaseLineData(rowData) {
    //     this.purchasingDetailService.getPurchaseLineData(rowData).subscribe(() => {
    //         if (rowData.businessUnit != this.userData.businessUnit) {
    //             this.getMenuItemAccessMap(rowData).subscribe(() => {
    //                 this.setUserCanEditWithCBUMenuAccess(rowData);
    //                 this.domain.dispatchEvent('PO_RECORD_CHANGED');
    //             });
    //         } else {
    //             this.purchasingDetailService.userCanEdit = this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType == "E";
    //             this.domain.dispatchEvent('PO_RECORD_CHANGED');
    //         }
    //     });
    // }

    // getMenuItemAccessMap(rowData) {
    //     let params = {
    //         "loginId":      this.userData.loginId,
    //         "businessUnit": rowData.businessUnit
    //     };
    //     return this.purchasingDetailService.getMenuItemAccessMap(params).subscribe(data => {
    //         this.domain.businessUnitToMenuItemAcessMap[rowData.businessUnit] = data.menuAccessMap;
    //         this.setUserCanEditWithCBUMenuAccess(rowData);
    //         this.domain.dispatchEvent('PO_RECORD_CHANGED');
    //     });
    // }

    // setUserCanEditWithCBUMenuAccess(rowData) {
    //     let menuAccessMap = this.domain.businessUnitToMenuItemAcessMap[rowData.businessUnit];
    //     this.purchasingDetailService.userCanEdit = this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType == "E" && lodash.get(menuAccessMap, "RIfrmRiPoLineItem2.accessType", "N") == "E";
    // }


    trackTabBy(index: number, item: TabInfo) {
		return item.url;
	}

    cleanup(eventType, transitionInfo?) {
        $log.info("cleanup eventType =" + eventType);
        switch (eventType) {
            case "stateChange":
                super.cleanup()
                $log.info("goingtostate=", transitionInfo.goingToState);
                if (this.domain.recordEdited && transitionInfo.goingToState != transitionInfo.leavingState) {
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxAngularService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    return false;
                }
                break;
            case "unloadHandler":
            case "tip:logout":
                super.cleanup(eventType);
                break;
        }
        return true;
    }
}