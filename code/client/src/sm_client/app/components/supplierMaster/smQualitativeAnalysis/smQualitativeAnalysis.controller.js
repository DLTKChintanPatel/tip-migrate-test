// LINT_TAG 92210C0263564CEB8633500245E417B9575E6930DC128C3207C5DD4C8F87C49B
'use strict';
import $log from 'hlog';
import SupplierMasterController from '../supplierMaster.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';

class SmQualitativeAnalysisController extends SupplierMasterController {
    constructor(smQAService, dataService, $state, suppliermasterdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('smQualitativeAnalysis', dataService, suppliermasterdomain, $state, $stateParams, $q, $scope, $location, $timeout);

        this.stateParams = $stateParams;
        this.stateName = $state.current.name;
        this.location =  $location;
        this.smQAService = smQAService;
        this.smQAContainer = 'smQAContainer';
        this.smQAGenericName = this.enums.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME;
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
        this.suppliermasterSelectedRow = this.domain.getSmRecord();
        if (!this.domain.accessMap.qic) {
            // should never get here as this tab should have been hidden
            this.userCanEdit = false;
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go('error', { "data": this.warningMessage });
        } else if (this.domain.accessMap.qic == "E") {
            this.userCanEdit = true;
        } else {
            this.userCanEdit = false;
        }
        this.isSmQualitativeViewOnly = (this.domain.getSupplierReadOnly() || !this.userCanEdit);
        this.gridCanEdit = !this.isSmQualitativeViewOnly;
        this.totalScore = 0;
        this.smQAGridData = [];

        let self = this;
        $scope.$on('SITE_CODE_CHANGED', function(event, arg) {
            self.loadQAData();
        });

        $scope.$on('SUPPLIER_CHANGED', function(event, arg) {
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

            self.loadQAData();
        });

        $scope.$on('SR_RECORD_SAVE', function () {
            self.saveData();
        });

        $scope.$on('SR_RECORD_CANCEL', function () {
            self.loadQAData();
        });

        this.activate();

    //     let userData = this.dataService.getUser().getUserData();
    }

    activate() {
        super.activate();
        this.loadQAData();
        this.applyMenuItemAccess();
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
                if (data.message == "MANAGE_BY_SITE_ERR") {
                    this.performClickOk = this.navToAddressTab;
                }
                angular.element('#warningMess').modal('show');
            } else {
                let result = this.calculateIndividualScore(data);
                this.smQAGridData = result.srQICRanksList;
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
            e.component.selectRows(e.key, true);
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
                this.saveData();
            } else {
                this.warningMessage = this.vari[0].ENTER_RANK_IN_RANGE;
                angular.element('#warningMess').modal('show');
                e.component.cancelEditData();
                // e.cancel = false;
            }
        };
        gridConfig['stateStoring'] = initGridStateStoring(this, this.smQAContainer, this.smQAGenericName);
        gridConfig['onToolbarPreparing'] = (e) => getToolBarConfig(e, this, this.smQAContainer, this.smQAGenericName, this.gridConfigList, this.vari[0]);

        return gridConfig;
    }

    saveData() {
        let params = {
            "srQicRanksList": this.smQAGridData,
            "businessUnit":   this.userData.businessUnit,
            "srCategory":     this.suppliermasterSelectedRow.srCategory,
            "supplierNumber": this.suppliermasterSelectedRow.supplier,
            "siteCode":       this.siteCode
        };

        this.smQAService.saveSmQICRanks(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMess').modal('show');
            } else {
                let result = this.calculateIndividualScore(data);
                this.smQAGridData = result.srQICRanksList;
                this.calculateTotalScore();
                this.domain.dataEdited = false;
            }
        });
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
        if (this.userData.restrictSupplier && this.userData.menuAccessMap.SRfrmSupplier3.accessType == "V") {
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
}

export default SmQualitativeAnalysisController;