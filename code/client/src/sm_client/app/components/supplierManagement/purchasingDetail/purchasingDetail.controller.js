// LINT_TAG 94BED202A5633467F6CC1C54175D549F72408628BB88B2967E86C3528524522D
'use strict';
import $log from 'hlog';
import SupplierManagementController from '../supplierManagement.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';
import lodash from 'lodash';

class PurchasingDetailController extends SupplierManagementController {
    constructor(purchasingDetailService, dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('purchasingDetail', dataService, suppliermanagementdomain, $state, $stateParams, $q, $scope, $timeout);
        this.domain = suppliermanagementdomain;
        this.dataService = dataService;
        this.parent = SupplierManagementController;
        this.pdService = purchasingDetailService;
        this.pdService.scope = $scope;
        this.vari = this.dataService.returnLanguage();
        this.pdService.vari = this.vari;
        this.$state = $state;
        this.messageDialogBoxService = messageDialogBoxService;

        this.poAuditGridContainer = this.enums.PO_AUDIT_GRID_CONTAINER;
        this.poAuditGenericName = this.enums.PO_AUDIT_GENERIC_NAME;
        this.poAuditGridData = [];
        this.poAuditGridConfig = this.getPoAuditGridConfig(this);

        this.currentShipmentIndex = 0;
        this.purchaseData = this.pdService.purchaseData;

        this.gridViewDataGrid = this.pdService.gridViewDataGrid;

        this.pdService.allAttachmentBarSettings = [];

        let self = this;
        $scope.$on('UPDATE_LANG', function() {
            self.vari = self.dataService.returnLanguage();
            self.pdService.vari = self.vari;
        });

        this.pdService.shipFirst = false;
        this.pdService.shipPrev = false;
        this.pdService.shipNext = false;
        this.pdService.shipLast = false;
        this.pdService.canDelete = false;
        this.pdService.canSave = false;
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

        if (!this.userData.menuAccessMap.RIfrmRiPoLineItem2) {
            this.pdService.userCanEdit = false;
            this.warningMessage = "You are not authorized to access Purchasing Detail";
            this.$state.go('error', { "data": this.warningMessage });
        } else {
            if (this.pdService.origPoLine && this.pdService.origPoLine.businessUnit !== this.userData.businessUnit) {
                this.setUserCanEditWithCBUMenuAccess(this.pdService.origPoLine);
            } else {
                this.pdService.userCanEdit = this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType == "E";
            }
            if (this.userData.menuAccessMap.RIfrmRiPoLineItem2) {
                $log.info("RIfrmRiPoLineItem2: " + this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType);
            }
            if (this.pdService.currentPOLine && this.pdService.currentPOLine.shipments) {
                $log.info("shipments: " + this.pdService.currentPOLine.shipments.length);
                if (this.pdService.currentPOLine.shipments.length > 0) {
                    this.moveToFirstShipment();
                }
            }

            this.pdService.canDelete = this.pdService.userCanEdit;
        }
    }

    moveToFirstShipment() {
        this.pdService.shipIndex = 0;
        this.pdService.shipFirst = false;
        this.pdService.shipPrev = false;
        if (this.pdService.shipLastIdx > 0) {
            this.pdService.shipNext = true;
            this.pdService.shipLast = true;
        } else {
            this.pdService.shipNext = false;
            this.pdService.shipLast = false;
        }
    }

    // movePrevShipment(){
    //     if (this.pdService.shipIndex > 0){
    //         this.pdService.shipIndex--;
    //         //this.purchaseData.shipmentNumber = this.pdService.currentPOLine.shipments[this.pdService.shipIndex].shipmentNumber;
    //     }
    //     if ( this.pdService.shipIndex == 0 ) {
    //         this.pdService.shipFirst = false;
    //         this.pdService.shipPrev = false;
    //     } else {
    //         this.pdService.shipFirst = true;
    //         this.pdService.shipPrev = true;
    //     }
    //     if ( this.pdService.shipIndex == this.pdService.shipLastIdx ) {
    //         this.pdService.shipNext = false;
    //         this.pdService.shipLast = false;
    //     } else {
    //         this.pdService.shipNext = true;
    //         this.pdService.shipLast = true;
    //     }

    // }

    // moveNextShipment(){
    //     if (this.pdService.shipIndex < this.pdService.shipLastIdx ){
    //         this.pdService.shipIndex++;
    //         //this.purchaseData.shipmentNumber = this.pdService.currentPOLine.shipments[this.pdService.shipIndex].shipmentNumber;
    //     }
    //     if ( this.pdService.shipIndex == 0 ) {
    //         this.pdService.shipFirst = false;
    //         this.pdService.shipPrev = false;
    //     } else {
    //         this.pdService.shipFirst = true;
    //         this.pdService.shipPrev = true;
    //     }
    //     if ( this.pdService.shipIndex == this.pdService.shipLastIdx ) {
    //         this.pdService.shipNext = false;
    //         this.pdService.shipLast = false;
    //     } else {
    //         this.pdService.shipNext = true;
    //         this.pdService.shipLast = true;
    //     }
    // }

    // moveToLastShipment(){
    //     this.pdService.shipIndex = this.pdService.shipLastIdx;
    //     //this.purchaseData.shipmentNumber = this.pdService.currentPOLine.shipments[this.pdService.shipIndex].shipmentNumber;
    //     this.pdService.shipNext = false;
    //     this.pdService.shipLast = false;
    //     if ( this.pdService.shipIndex == 0 ) {
    //         this.pdService.shipFirst = false;
    //         this.pdService.shipPrev = false;
    //     } else {
    //         this.pdService.shipFirst = true;
    //         this.pdService.shipPrev = true;
    //     }
    // }

    selectPOLine(rowData) {
        this.pdService.origPoLine = angular.copy(rowData);
        this.pdService.purchaseData.poNumber = rowData.poNumber;
        this.pdService.purchaseData.releaseNumber = rowData.releaseNumber;
        this.pdService.purchaseData.poLine = rowData.poLine;
        this.pdService.purchaseData.businessUnit = rowData.businessUnit;
        this.getPurchaseLineData(rowData);
    }

    needToSaveOrCancel() {
        let warningMessage = this.vari[0].SAVE_DATA_WARNING;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    moveToFirst() {
        if (!this.pdService.canSave) {
            this.pdService.opLineIndex = 0;
            this.selectPOLine(this.pdService.sortedFilteredGpoLineList[this.pdService.opLineIndex]);
        } else {
            this.needToSaveOrCancel();
        }
    }

    movePrev() {
        if (!this.pdService.canSave) {
            if (this.pdService.opLineIndex > 0) {
                this.pdService.opLineIndex--;
            }
            this.selectPOLine(this.pdService.sortedFilteredGpoLineList[this.pdService.opLineIndex]);
        } else {
            this.needToSaveOrCancel();
        }
    }

    moveNext() {
        if (!this.pdService.canSave) {
            if (this.pdService.opLineIndex < this.pdService.sortedFilteredGpoLineList.length - 1) {
                this.pdService.opLineIndex++;
            }
            this.selectPOLine(this.pdService.sortedFilteredGpoLineList[this.pdService.opLineIndex]);
        } else {
            this.needToSaveOrCancel();
        }
    }

    moveToLast() {
        if (!this.pdService.canSave) {
            this.pdService.opLineIndex = this.pdService.sortedFilteredGpoLineList.length - 1;
            this.selectPOLine(this.pdService.sortedFilteredGpoLineList[this.pdService.opLineIndex]);
        } else {
            this.needToSaveOrCancel();
        }
    }

    allowPrev() {
        return this.pdService.sortedFilteredGpoLineList && this.pdService.sortedFilteredGpoLineList.length && this.pdService.opLineIndex > 0;
    }

    allowNext() {
        return this.pdService.sortedFilteredGpoLineList && this.pdService.sortedFilteredGpoLineList.length && this.pdService.opLineIndex < (this.pdService.sortedFilteredGpoLineList.length - 1);
    }

    cancelPO() {
        cancelAttachmentBars(this.pdService.allAttachmentBarSettings).then(() => {
            this.pdService.canSave = false;
            angular.merge(this.pdService.currentPOLine, this.pdService.origPoLine);
            this.selectPOLine(this.pdService.currentPOLine);
        });
    }

    savePO() {
        var self = this;
        saveAttachmentBars(this.pdService.allAttachmentBarSettings).then(() => {
            $log.info("savePO");
            // is a save actually needed?
            if (self.pdService.currentPOLine.routeCode !== self.pdService.newRouteCode ||
                self.pdService.TFtoBoolean(self.pdService.currentPOLine.inspRequired) !== self.pdService.newInspRequired ||
                self.pdService.currentPOLine.poLineNotes !== self.pdService.origPoLineNotes ||
                self.pdService.TFtoBoolean(self.pdService.currentPOLine.isAttachmentRevised) ||
                self.pdService.currentPOLine.planningStatus !== self.pdService.newPlanningStatus ||
                self.pdService.AStatusToBoolean(self.pdService.currentPOLine.rStatus) !== self.pdService.activeStatusToggle) {
                var params = this.pdService.getParamBase();
                $log.info("loginId: " + params.loginId);
                var updateRecord =
                {
                    "rStatus":          self.pdService.BooleanToAStatus(self.pdService.activeStatusToggle),
                    "poNumber":         self.pdService.currentPOLine.poNumber,
                    "poLine":           self.pdService.currentPOLine.poLine,
                    "releaseNumber":    self.pdService.currentPOLine.releaseNumber,
                    "businessUnit":     self.pdService.currentPOLine.businessUnit,
                    "routeCode":        self.pdService.currentPOLine.routeCode,
                    "planningStatus":   self.pdService.currentPOLine.planningStatus,
                    "inspRequired":     self.pdService.currentPOLine.inspRequired,
                    "poLineStatus":     self.pdService.currentPOLine.poLineStatus,
                    "hostOrganization": self.pdService.currentPOLine.hostOrganization,
                    "revision":         self.pdService.currentPOLine.revision
                };
                params.purchasingDetailRecord = updateRecord;
                params.activateOutboundPoRouting = this.userData.businessUnitObj.activateOutboundPoRouting;
                params.newRouteCode = self.pdService.newRouteCode;
                params.newPlanningStatus = self.pdService.newPlanningStatus;
                var inspectionRequiredString = "";
                if (!(self.pdService.newInspRequired == null)) {
                    if (self.pdService.newInspRequired) {
                        inspectionRequiredString = "T";
                    } else {
                        inspectionRequiredString = "F";
                    }
                }

                params.newInspRequired = inspectionRequiredString;
                params.rStatusNeedsUpdate = (self.pdService.AStatusToBoolean(self.pdService.currentPOLine.rStatus) !== self.pdService.activeStatusToggle);//maybe not needed
                $log.info("activeStatusValue = " + params.activeStatusValue);
                params.purchaseNotesMtsn = self.pdService.currentPOLine.purchaseNotesMtsn;
                $log.info("PurchaseNoteMtsn: " + params.purchaseNotesMtsn);
                params.purchaseNotes = self.pdService.currentPOLine.poLineNotes;
                $log.info("purchaseNotes: " + params.purchaseNotes);
                params.purchaseNotesChanged = (self.pdService.currentPOLine.poLineNotes !== self.pdService.origPoLineNotes);
                $log.info("purchaseNotesChanged: " + params.purchaseNotesChanged);
                params.attachmentGrp = self.pdService.currentPOLine.attachmentGrp;
                params.isAttachmentRevised = self.pdService.currentPOLine.isAttachmentRevised;
                this.pdService.updatePD(params);
                if (params.rStatusNeedsUpdate) {
                    params.rStatusNeedsUpdate = false;
                }
            }
            self.pdService.canSave = false;
        });
    }

    needUpdate(source) {
        $log.info('needUpdate: ' + source);
        if ( this.pdService.userCanEdit ) {
            this.pdService.canSave = true;
        } else {
            this.pdService.canSave = false;
        }
        $log.info("canSave: " + this.pdService.canSave);
    }

    inspReqClick() {
        if (this.pdService.riSetupData.poInspRequiredValidate == 'M') {
            this.warningMessage = this.vari[0].CONFIRM_INSP_REQUIRED;
            angular.element("#warnPoInspRequired").modal("show");
        }
    }

    clickWarningYes () {
        this.pdService.newInspRequired = true;
        angular.element("#warnPoInspRequired").modal("hide");
    }

    clickWarningNo () {
        //this.pdService.newInspRequired = false;
        angular.element("#warnPoInspRequired").modal("hide");
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deletePO();
                }
            });
    }

    deletePO(action) {
        let params = {
            "poNumber":      this.pdService.currentPOLine.poNumber,
            "releaseNumber": this.pdService.currentPOLine.releaseNumber,
            "poLine":        this.pdService.currentPOLine.poLine,
            "businessUnit":  this.pdService.currentPOLine.businessUnit
        };
        this.dataService.deletePO(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.$state.go('error', { "data": this.warningMessage });
            } else {
                this.removePO();
            }
        });
    }

    viewReactivateButton() {
        let canReactivate = false;
        if ( (this.pdService.userCanEdit)
            && (this.pdService.currentPOLine)
            && (this.pdService.currentPOLine.businessUnit == this.userData.businessUnit)
            && (this.pdService.currentPOLine.rstatus == 'I')
        ) {
            canReactivate = true;
        }
        return canReactivate;
    }

    openReactivateConfirmModal() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].PURCHASING_DETAIL);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.reactivatePO();
                }
            });
    }

    reactivatePO(action) {
        let params = {
            "poNumber":      this.pdService.currentPOLine.poNumber,
            "releaseNumber": this.pdService.currentPOLine.releaseNumber,
            "poLine":        this.pdService.currentPOLine.poLine,
            "businessUnit":  this.pdService.currentPOLine.businessUnit
        };
        this.dataService.reactivatePO(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                this.$state.go('error', { "data": this.warningMessage });
            } else {
                this.removePO();
            }
        });
    }

    removePO () {
        this.pdService.poLineList.splice(this.pdService.poLineList.indexOf(this.pdService.currentPOLine), 1);
        if (this.pdService.opLineIndex == null) {
            this.pdService.opLineIndex = 0;
        }
        if (this.pdService.sortedFilteredGpoLineList.length > 0) {
            if (this.pdService.opLineIndex > 0) {
                this.pdService.opLineIndex -= 1;
            } else {
                if (this.$state.current.name.indexOf('gridview') == -1) {
                    this.pdService.sortedFilteredGpoLineList.splice(0, 1);
                }
            }
            this.pdService.scope.$broadcast('RECORD_DELETED');
            let rowData = this.pdService.sortedFilteredGpoLineList[this.pdService.opLineIndex];
            this.pdService.opLineIndex = this.pdService.sortedFilteredGpoLineList.indexOf(rowData);
            this.pdService.purchaseData.poNumber = rowData.poNumber;
            this.pdService.purchaseData.releaseNumber = rowData.releaseNumber;
            this.pdService.purchaseData.poLine = rowData.poLine;
            //this.pdService.purchaseData.shipmentNumber = rowData.shipmentNumber;
            this.pdService.purchaseData.businessUnit = rowData.businessUnit;
            this.getPurchaseLineData(rowData);
            this.pdService.origPoLine = angular.copy(rowData);
            this.pdService.currentPOLine = rowData;
            if (this.$state.current.name.indexOf('gridview') != -1) {
                getGridInstance('gridViewContainer').selectRows(rowData, false);
            }
        } else {
            this.pdService.opLineIndex = 0;
            this.pdService.purchaseData.poNumber = null;
            this.pdService.purchaseData.releaseNumber = null;
            this.pdService.purchaseData.poLine = null;
            //this.pdService.purchaseData.shipmentNumber = null;
            this.pdService.purchaseData.businessUnit = null;
            this.pdService.origPoLine = null;
            this.pdService.currentPOLine = null;
        }
    }

    downloadReport () {
        $log.info( "downloadReport" );
    }

    //Inspection plan is a report
    getInspectionPlan() {
        if (this.pdService.currentPOLine.inspRequired == 'F') {
            this.warningMessage = this.vari[0].NO_PO_PREVIEW_CRITERIA;
            angular.element("#warnPoInspRequiredPreviewCrit").modal("show");
        } else {
            let params = {
                "businessUnit": this.pdService.currentPOLine.businessUnit,
                "partNumber":   this.pdService.currentPOLine.partNumber,
                "partRevision": this.pdService.currentPOLine.partRevision,
                "poNumber":     this.pdService.currentPOLine.poNumber,
                "poLine":       this.pdService.currentPOLine.poLine,
                "supplier":     this.pdService.currentPOLine.supplier,
                "siteCode":     this.pdService.currentPOLine.siteCode,
                "commodity":    this.pdService.currentPOLine.commodityCode,
                "partGroup":    this.pdService.currentPOLine.partGroup
            };
            this.dataService.getInspectionPlans(params).then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    this.$state.go('error', { "data": this.warningMessage });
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
                    //  this.pdService.currentPOLine.partNumber
                    //  this.pdService.currentPOLine.partRevision
                    //  this.pdService.currentPOLine.poNumber
                    //  his.pdService.currentPOLine.poLine
                    //  this.pdService.currentPOLine.commodityCode
                    //  this.pdService.currentPOLine.supplier
                    //  this.pdService.currentPOLine.siteCode
                    //  this.pdService.currentPOLine.poLineNotes
                    //  this.pdService.currentPOLine's attachment filename
                }
            });

            $log.info( "downloadReport" );
        }
    }

    clickInspPlanWarningYes () {
        angular.element("#warnPoInspRequiredPreviewCrit").modal("hide");
    }

    displayAuditTrail() {
        if (this.pdService.currentPOLine) {
            let params = {
                "businessUnit":  this.pdService.currentPOLine.businessUnit ? this.pdService.currentPOLine.businessUnit : this.userData.businessUnit,
                "poNumber":      this.pdService.currentPOLine.poNumber,
                "releaseNumber": this.pdService.currentPOLine.releaseNumber,
                "poLine":        this.pdService.currentPOLine.poLine
            };
            this.dataService.getPoAuditTrail(params).then(result => {
                let data = result.data;
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    this.$state.go('error', { "data": this.warningMessage });
                } else {
                    this.poAuditGridData = data.auditTrail;
                    getGridInstance(this.poAuditGridContainer).refresh();
                    angular.element('#poAuditTrailModal').modal('show');
                }
            });
        }
    }

    getPoAuditGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.pdService.getPoAuditTrailListGridColumns(self.vari[0]);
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
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.poAuditGridContainer);
            let selectedRows = dataGrid.getSelectedRowsData();
            if (!selectedRows || selectedRows.length == 0) {
                dataGrid.selectRows(this.poAuditGridData[0], false);
            }
        };
        gridConfig.stateStoring = initGridStateStoring( this, this.poAuditGridContainer, this.poAuditGenericName );
        gridConfig.onToolbarPreparing = (e) => getToolBarConfig(e,
            this,
            this.poAuditGridContainer,
            this.poAuditGenericName,
            this.gridConfigList,
            this.vari[0]);

        return gridConfig;
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.pdService.canSave) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }

    getCurrentSelectedPoLineRecords() {
        let dataGrid = getGridInstance('gridViewContainer');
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
        } else if (this.pdService.currentPOLine && this.pdService.currentPOLine.poNumber) {
            let poLine = {
                "poNumber":          this.pdService.currentPOLine.poNumber,
                "poLine":            this.pdService.currentPOLine.poLine,
                "releaseNumber":     this.pdService.currentPOLine.releaseNumber,
                "businessUnit":      this.pdService.currentPOLine.businessUnit,
                "routeCode":         this.pdService.currentPOLine.routeCode,
                "inspRequired":      this.pdService.currentPOLine.inspRequired,
                "poLineStatus":      this.pdService.currentPOLine.poLineStatus,
                "hostOrganization":  this.pdService.currentPOLine.hostOrganization,
                "revision":          this.pdService.currentPOLine.revision,
                "transactionStatus": this.pdService.currentPOLine.transactionStatus,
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
            this.dataService
                .reprocessPoLineItemRecords(params)
                .then(result => result.data)
                .then(data => {
                    if (data.message) {
                        this.pdService.warningMessage = this.getVariMessage(data.message);
                        angular.element('#warningMess').modal('show');
                    } else if (data.purchasingDetailList && data.purchasingDetailList.length) {
                        this.pdService.currentPOLine.transactionStatus = 'R';
                        this.pdService.origPoLine.transactionStatus = 'R';
                        if (this.pdService.poLineList && this.pdService.poLineList.length) {
                            this.pdService.poLineList.forEach(poLine1 => {
                                data.purchasingDetailList.forEach(poLine2 => {
                                    if (this.poLineEquals(poLine1, poLine2)) {
                                        poLine1.revision = poLine2.revision;
                                        poLine1.whoModified = poLine2.whoModified;
                                        poLine1.dateModified = poLine2.dateModified;
                                        poLine1.transactionStatus = poLine2.transactionStatus;
                                    }
                                });
                            });
                            if (this.pdService.currentPOLine) {
                                data.purchasingDetailList.forEach(poLine2 => {
                                    if (this.poLineEquals(this.pdService.currentPOLine, poLine2)) {
                                        this.pdService.currentPOLine.revision = poLine2.revision;
                                        this.pdService.currentPOLine.whoModified = poLine2.whoModified;
                                        this.pdService.currentPOLine.dateModified = poLine2.dateModified;
                                        this.pdService.currentPOLine.transactionStatus = poLine2.transactionStatus;
                                    }
                                });
                            }
                            if (this.pdService.origPoLine) {
                                data.purchasingDetailList.forEach(poLine2 => {
                                    if (this.poLineEquals(this.pdService.origPoLine, poLine2)) {
                                        this.pdService.origPoLine.revision = poLine2.revision;
                                        this.pdService.origPoLine.whoModified = poLine2.whoModified;
                                        this.pdService.origPoLine.dateModified = poLine2.dateModified;
                                        this.pdService.origPoLine.transactionStatus = poLine2.transactionStatus;
                                    }
                                });
                            }
                        }
                    }
                });
        }
    }

    getPurchaseLineData(rowData) {
        this.pdService.getPurchaseLineData(rowData).then(() => {
            if (rowData.businessUnit != this.userData.businessUnit) {
                this.getMenuItemAccessMap(rowData).then(() => {
                    this.setUserCanEditWithCBUMenuAccess(rowData);
                    this.pdService.scope.$broadcast('PO_RECORD_CHANGED');
                });
            } else {
                this.pdService.userCanEdit = this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType == "E";
                this.pdService.scope.$broadcast('PO_RECORD_CHANGED');
            }
        });
    }

    getMenuItemAccessMap(rowData) {
        if (this.domain.businessUnitToMenuItemAcessMap[rowData.businessUnit]) {
            return Promise.resolve();          
        } else {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": rowData.businessUnit
            };
            return this.pdService.getMenuItemAccessMap(params).then(data => {
                this.domain.businessUnitToMenuItemAcessMap[rowData.businessUnit] = data.menuAccessMap;
                this.setUserCanEditWithCBUMenuAccess(rowData);
                this.pdService.scope.$broadcast('PO_RECORD_CHANGED');
            });
        }
    }

    setUserCanEditWithCBUMenuAccess(rowData) {
        let menuAccessMap = this.domain.businessUnitToMenuItemAcessMap[rowData.businessUnit];
        this.pdService.userCanEdit = this.userData.menuAccessMap.RIfrmRiPoLineItem2.accessType == "E" && lodash.get(menuAccessMap, "RIfrmRiPoLineItem2.accessType", "N") == "E";
    }
}

export default PurchasingDetailController;
