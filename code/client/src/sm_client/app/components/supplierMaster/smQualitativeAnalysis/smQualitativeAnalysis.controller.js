// LINT_TAG D7F9575FAE5AABA735F96EB1DC39973606179F5CD1820AF8FA91CC8265A9CB2A
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class SmQualitativeAnalysisController extends SupplierMasterController {
    constructor(smQAService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('smQualitativeAnalysis', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);
        this.scope = $scope;
        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.location =  $location;
        this.smQAService = smQAService;
        this.smQAContainer = 'smQAContainer';
        this.smQAAuditContainer = 'smQAAuditContainer';
        this.smQAGenericName = this.enums.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME;
        this.smQAAuditGenericName = this.enums.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME;
        this.messageDialogBoxService = messageDialogBoxService;
        if (this.vari) {
            this.smQAGridConfig = this.getListGridConfig(this.vari);
        } else {
            let self = this;
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.smQAGridConfig = self.getListGridConfig(self.vari);
            });
        }
        this.smPwadmin = this.domain.getSmPwadmin();
        this.targetRow = null;
        if (!this.domain.accessMap.qic) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.qic == "E" && this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmQualitativeViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmQualitativeViewOnly;
        this.totalScore = 0;
        this.smQAGridData = [];
        this.smQAAuditGridData = [];
        this.originalSmQAGridData = [];
        this.selectedQaRowIndex = null;

        let self = this;
        $scope.$on('SITE_CODE_CHANGED', function(event, arg) {
            self.loadQAData();
        });

        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
            self.commentAttachSettings.attachmentGrp = 0;
            self.commentsText = '';
            if ( self.domain.currentSupplier.businessUnit != self.userData.businessUnit || self.domain.currentSupplier.rstatus != 'A') {
                self.domain.setSupplierReadOnly(true);
                self.setScreenViewOnly();
            } else {
                self.domain.setSupplierReadOnly(false);
                self.isSmQualitativeViewOnly = !self.userCanEdit;
                if ( self.isSmQualitativeViewOnly ) {
                    self.setScreenViewOnly();
                } else {
                    self.gridCanEdit = true;
                }
                if ( self.domain.rwChange ) {
                    self.$state.go(self.stateName, {}, { "reload": self.stateName });
                }
            }
            self.selectedQaRowIndex = null;

            self.loadQAData();
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.loadQAData();
        });

        this.activate();
        this.initAttachmentBars();

    //     let userData = this.dataService.getUser().getUserData();
    }

    activate() {
        super.activate();
        this.loadQAData();
        this.applyMenuItemAccess();
    }

    initAttachmentBars() {
        this.commentAttachSettings = {
            "isViewOnly":          this.isSmQualitativeViewOnly,
            "moduleType":          "SR",
            "canInsertAttachment": true,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        this.auditAttachmentSettings = {
            "isViewOnly":          true,
            "moduleType":          "SR",
            "canInsertAttachment": false,
            "maxAttachmentSize":   0,
            "allowProprietary":    false,
            "canShowProprietary":  false,
            "businessUnit":        "",
            "attachmentGrp":       0,
            "viewingDoc":          false
        };
        super.setupAttachBars(this.commentAttachSettings);
        super.setupAttachBars(this.auditAttachmentSettings);
        this.domain.allAttachmentBarSettings = [ this.commentAttachSettings ];
    }

    loadQAData() {
        if (this.userData.businessUnitObj.activateSupplierBySiteCode === 'T') {
            if (this.domain.getCurrentSiteCode()) {
                this.siteCode = this.domain.getCurrentSiteCode();
            } else {
                this.siteCode = null;
            }
        } else {
            // Not sure on this one...
            this.siteCode = this.userData.businessUnitObj.defaultSiteCode;
        }
        let params = {
            "supplierNumber":           this.domain.currentSupplierNumber,
            "siteCode":                 this.siteCode,
            "businessUnit":             this.domain.supplierBusinessUnit,
            "srCategory":               this.domain.getCurrentSupplier().srCategory,
            "manageSupplierBySiteCode": this.userData.businessUnitObj.activateSupplierBySiteCode === 'T' ? true : false
        };
        this.smQAService.getQualitativeAnalysisData(params).then(data => {
            $log.info('getQualitativeAnalysisData', data);
            if (data.message) {
                if (data.message.indexOf("exception") >= 0) {
                    this.warningMessage = data.message;
                } else {
                    this.warningMessage = this.vari[0][data.message];
                }
                if (data.message == "PLEASE_ENTER_SITE_CODE_BEFORE_CONTINUTING") {
                    this.performClickOk = this.navToAddressTab;
                }
                angular.element('#warningMess').modal('show');
            } else {
                let result = this.calculateIndividualScore(data);
                this.smQAGridData = result.srQICRanksList;
                this.originalSmQAGridData = angular.copy( this.smQAGridData );
                this.calculateTotalScore();
                this.calculateTotalWeight();
            }
        });
    }

    clickedOk() {
        if (this.performClickOk) {
            this.performClickOk("warningMess");
        }
    }

    dataModified() {
        this.domain.recordEdited = true;
    }

    getAuditListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();  //Load default config from Grid Component
        gridConfig.columnAutoWidth = true;
        gridConfig['columns'] = this.smQAService.getListGridColumns(this.vari[0], true);
        gridConfig['editing'] =  {
            "mode": 'cell'
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.smQAAuditContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0) {
                e.component.selectRowsByIndexes(0);
            }
        };
        gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick ', e);
            e.component.selectRows(e.key, false);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, true);
            }
        };
        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            this.getMemoAndAttachmentAudit();
        };

        gridConfig.stateStoring = initGridStateStoring(this, this.smQAAuditContainer, this.smQAAuditGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, this, this.smQAAuditContainer, this.smQAAuditGenericName, this.gridConfigList, this.vari[0]);
        };
        return gridConfig;
    }

    getListGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        gridConfig['columns'] = this.smQAService.getListGridColumns(this.vari[0], this.isSmQualitativeViewOnly);
        gridConfig['editing'] =  {
            "mode": 'cell'
        };
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            var dataGrid = getGridInstance(this.smQAContainer);
            var keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 || this.selectedQaRowIndex == null) {
                e.component.selectRowsByIndexes(0);
                this.selectedQaRowIndex = 0;
            } else if (this.selectedQaRowIndex != null) {
                e.component.selectRowsByIndexes(this.selectedQaRowIndex);
            }
        };
        gridConfig['onCellClick'] = (e) =>{
            $log.info('onCellClick ', e);
            this.selectedQaRowIndex = e.rowIndex;
            e.component.selectRows(e.key, false);
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                e.component.selectRows(e.key, true);
            }
        };
        gridConfig['bindingOptions'] =  {
            "dataSource":            'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowAdding':   false,
        };
        gridConfig['onRowUpdated'] = (e) =>{
            $log.info('onRowUpdated', e);
            // this.saveTaskPlans(true);
            // this.isRowUpdated = true;
        };
        gridConfig['onRowUpdating'] = (e) =>{
            $log.info('onRowUpdating', e);
            e.cancel = true;
            if (e.newData.rank != null && e.newData.rank > 0 && e.newData.rank <= 100) {
                e.cancel = false;
                e.key.rank = e.newData.rank;
                e.key.score = (e.key.qicWeight / 100) * e.key.rank;
                this.calculateTotalScore();
                // this.saveData();
            } else {
                this.warningMessage = this.vari[0].ENTER_RANK_IN_RANGE;
                angular.element('#warningMess').modal('show');
                e.component.cancelEditData();
                // e.cancel = false;
            }
            // this.setMemoAndAttachment();
            this.dataModified();
        };
        gridConfig['onSelectionChanged'] = (e) => {
            this.targetRow = e.currentDeselectedRowKeys[0];
            this.selectedQaRowIndex = this.smQAGridData.indexOf(e.selectedRowsData[0]);
            if (this.targetRow) {
                saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                    this.targetRow = null;
                    this.getMemoAndAttachment();
                });
            } else {
                this.getMemoAndAttachment();
            }
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smQAContainer, this.smQAGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smQAContainer, this.smQAGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    saveData() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            // this.setMemoAndAttachment();
            let params = {
                "srQicRanksList": this.smQAGridData,
                "businessUnit":   this.userData.businessUnit,
                "srCategory":     this.domain.getCurrentSupplier().srCategory,
                "supplierNumber": this.domain.currentSupplierNumber,
                "siteCode":       this.siteCode
            };

            this.smQAService.saveSmQICRanks(params).then(data =>{
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    let result = this.calculateIndividualScore(data);
                    this.smQAGridData = result.srQICRanksList;
                    this.originalSmQAGridData = angular.copy( this.smQAGridData );
                    this.calculateTotalScore();
                    this.domain.dataEdited = false;
                    this.domain.recordEdited = false;
                }
            });
        });
    }

    getSelectedRow() {
        let rows = gridGetSelectedRowsDataAll(this.smQAContainer);
        return rows[0];
    }

    getSelectedRowAudit() {
        let rows = gridGetSelectedRowsDataAll(this.smQAAuditContainer);
        return rows[0];
    }

    cancelData() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.smQAGridData = angular.copy(this.originalSmQAGridData);
            this.domain.recordEdited = false;
            var dataGrid = getGridInstance(this.smQAContainer);
            if (dataGrid) {
                dataGrid.refresh();
            }
        });
    }

    getMemoAndAttachment() {
        let row = this.getSelectedRow();
        if (row != null) {
            this.selectedRow = row;
            this.commentAttachSettings.attachmentGrp = this.selectedRow.attachmentGrp;
            // this.commentText = row.commentText;
        }
    }

    getMemoAndAttachmentAudit() {
        let row = this.getSelectedRowAudit();
        if (row != null) {
            this.selectedRowAudit = row;
            this.auditAttachmentSettings.attachmentGrp = this.selectedRowAudit.attachmentGrp;
        }
    }

    memoChanged() {
        let row = this.getSelectedRow();
        if (row != null) {
            row.commentsRevised = true;
            // row.commentText = this.selectedRow.commentText;
        }
        this.domain.recordEdited = true;
    }

    saveCommentAttachments(attachmentGrp) {
        let row = this.getSelectedRow();
        if (this.targetRow) {
            row = this.targetRow;
        }
        if (row != null) {
            row.attachmentGrp = attachmentGrp;
        }
        this.domain.recordEdited = true;
    }

    calculateTotalScore() {
        let totalScore = 0;
        if (this.smQAGridData) {
            for (let i = 0;i < this.smQAGridData.length;i++) {
                // this.smQAGridData[i].score = (this.smQAGridData[i].qicWeight/100)*this.smQAGridData[i].rank
                totalScore = totalScore + this.smQAGridData[i].score;
            }
        }
        this.totalScore = totalScore;
    }

    calculateIndividualScore(data) {
        if (data.srQICRanksList) {
            for (let i = 0;i < data.srQICRanksList.length;i++) {
                data.srQICRanksList[i].score =  (data.srQICRanksList[i].qicWeight / 100) * data.srQICRanksList[i].rank;
            }
        }
        return data;
    }

    applyMenuItemAccess() {
        /*Based on menu item access set following flag
          For accessType == "E" default permissions will apply*/
        if (this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
            this.setScreenViewOnly();
        }
    }

    /**Set screen in view only mode */
    setScreenViewOnly() {
        this.isSmQualitativeViewOnly = true;
        this.gridCanEdit = false;
    }

    calculateTotalWeight() {
        let totalWeight = 0;
        if (this.smQAGridData) {
            for (let i = 0;i < this.smQAGridData.length;i++) {
                // this.smQAGridData[i].score = (this.smQAGridData[i].qicWeight/100)*this.smQAGridData[i].rank
                totalWeight = totalWeight + this.smQAGridData[i].qicWeight;
            }
        }
        this.totalWeight = totalWeight;
    }

    getSrQicRanksAuditTrail() {
        let dataGrid = getGridInstance( this.smQAContainer );
        let rows = dataGrid.getSelectedRowsData();
        // error if none selected
        if ( !rows || rows.length == 0 ) {
            this.warningMessage = this.vari[0].AT_LEAST_ONE_ROW;
            angular.element( '#warningMess' ).modal( 'show' );
            return;
        }
        this.smQAAuditGridConfig = this.getAuditListGridConfig(this.vari);
        this.auditAttachmentSettings.attachmentGrp = 0;
        let row = rows[0];
        let params = {};
        params.businessUnit = row.businessUnit;
        params.supplierNumber = row.supplierNumber;
        params.srCategory = row.srCategory;
        params.siteCode = row.siteCode;
        params.qicCode = row.qicCode;

        this.smQAService.getSrQicRanksAudit(params).then(data => {
            $log.info('getSrQicRanksAudit', data);
            if (data.message) {
                this.warningMessage = this.vari[0][message] ? this.vari[0][message] : message;
                angular.element( '#warningMess' ).modal( 'show' );
            } else {
                this.smQAAuditGridData = data.srQICRanksAuditList;
                angular.element( '#auditModal' ).modal( 'show' );
            }
        });
    }

    cleanup(eventType, event) {
        $log.info("cleanup eventType =" + eventType);
        var doLogout = true;
        switch (eventType) {
            case "messageHandler":
                super.cleanup();
                doLogout = false;
                break;
            case "stateChange":
                if (event) {
                    //Need to show warning when user wants to navigate to different screen without creating a DM
                    if (this.domain.dataEdited || this.domain.recordEdited) {
                        this.goingToStateWithoutSaving = super.getGoingToState();
                        event.preventDefault();
                        doLogout = false;
                        let warningMessage = this.vari[0].WARN_ON_NAVIGATION;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
                            .then(response => {
                                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                                    if (this.goingToStateWithoutSaving) {
                                        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
                                            this.domain.dataEdited = false;
                                            this.domain.recordEdited = false;
                                            this.domain.isCreating = false;
                                            // this.cancelClick();
                                            this.$state.go(this.goingToStateWithoutSaving, {});
                                        });
                                    }
                                }
                            });
                        break;
                    }
                }
                super.cleanup();
                $log.info("goingtostate=", super.getGoingToState());
                doLogout = false;
                break;
            case "unloadHandler": {
                super.cleanup("unloadHandler");
                break;
            }
            case "tip:logout":
                super.cleanup();
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SmQualitativeAnalysisController;