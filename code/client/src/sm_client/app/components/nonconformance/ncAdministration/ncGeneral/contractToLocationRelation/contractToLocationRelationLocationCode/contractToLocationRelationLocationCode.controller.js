'use strict';
import $log from 'hlog';
import contractToLocationRelationController from '../contractToLocationRelation.controller';
import { openContractFindForm } from '../../../../../common/contractFindForm/contractFindForm.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class contractToLocationRelationLocationCodeController extends contractToLocationRelationController {
    constructor(contractToLocationRelationLocationCodeService, dataService, $state, contracttolocationrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('contractToLocationRelationLocationCode', dataService, contracttolocationrelationdomain, contractToLocationRelationLocationCodeService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = contracttolocationrelationdomain;
        this.contractToLocationRelationLocationCodeService = contractToLocationRelationLocationCodeService;
        this.userData = this.dataService.getUser().getUserData();

        this.loadData();

        var self = this;
        $scope.$on('CONTRACT_CHANGED', function (event, arg) {
            this.loadContractLocationRelList();
            // self.locationCodeRelListGridData = self.domain.contractLocationData;
            // if(self.locationCodeRelListGridData.length > 0){
            //     self.selectedStepIndex = 0;
            //     self.selectedStep = self.locationCodeRelListGridData[self.selectedStepIndex];
            //     let dataGrid = getGridInstance( self.gridListContainer );
            //     dataGrid.selectRows(self.selectedStep, false );
            // }
            // self.opRecordedEdited = false;
        });
    }

    loadData() {
        this.loadContractLocationRelList();
        this.contractToLocationRelationGridConfig = this.contractToLocationRelationSetGridConfig(this);
    }

    loadContractLocationRelList() {
        if (this.domain.selectedContract) {
            let params = {
                businessUnit: this.domain.selectedContract.businessUnit,
                contract: this.domain.selectedContract.contract,
            }
            this.dataService.getContractLocationData(params)
                .then(data => {
                    $log.info('contractLocationData: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#contractToLocationRelWarningModal').modal('show');
                    } else {
                        if (data.data.contractLocationData) {
                            this.contractToLocationRelationGridData = data.data.contractLocationData;
                            this.originalContractToLocationRelationGridData = angular.copy(this.contractToLocationRelationGridData);
                        } else {
                            this.originalContractToLocationRelationGridData = angular.copy(this.contractToLocationRelationGridData);
                        }
                    }
                });
        }
    }

    contractToLocationRelationSetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.contractToLocationRelationLocationCodeService.getCriteriaGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editable = false;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.enableAppearanceFocusedRow = false;
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode": 'row',
            "allowUpdating": !this.screenIsViewOnly,
            "allowDeleting": !this.screenIsViewOnly,
            "allowAdding": !this.screenIsViewOnly
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            e.component.selectRowsByIndexes(0);
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.parentType == 'dataRow') {
                if (e.dataField == 'locateCode') {
                    e.editorOptions.maxLength = 20;
                }
            }
        };
        gridConfig.onEditingStart = (e) => {
            $log.info('onEditingStart', e);
            if (e.data.origBusinessUnit != this.userData.businessUnit) {
                e.cancel = true;
            } else {
                // e.component.columnOption( "statusCode", "allowEditing", false );
            }
        };
        gridConfig.onRowInserted = (e) => {
            this.gridClean = false;
        };
        gridConfig.onRowDeleted = (e) => {
            this.gridClean = false;
        };
        gridConfig.onRowUpdating = (e) => {
            e.newData.locateCode = e.newData.locateCode ? e.newData.locateCode.toUpperCase() : null;
        };
        gridConfig.onRowUpdated = (e) => {
            let defer = $.Deferred();
            this.saveRow(e.key, defer, e);
            e.cancel = defer.promise();
            this.gridClean = false;
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info('onInitNewRow', e);
            e.component.columnOption("locateCode", "allowEditing", true);
        };
        gridConfig.onCellPrepared = (e) => {
            if (e.rowType == "data" && e.column.command == "edit") {
                var $links = e.cellElement.find(".dx-link");
                if (e.row.data.origBusinessUnit != this.userData.businessUnit) {
                    $links.filter(".dx-link-edit").remove();
                    $links.filter(".dx-link-delete").remove();
                }
            }

            if (e.rowType != "data" || !e.row.isEditing) {
                return;
            }
            if (e.column.dataField === 'locateCode' && !e.row.inserted) {
                //e.component.columnOption( "locateCode", "cssClass", 'readonly' );
                e.component.columnOption("locateCode", "allowEditing", false);
            }
        };
        gridConfig.onRowInserting = (e) => {
            $log.info('onRowInserting', e);
            e.data.locateCode = e.data.locateCode ? e.data.locateCode.toUpperCase() : null;

            let defer = $.Deferred();
            this.insertRow(e.data, defer, e);
            e.cancel = defer.promise();
        };
        gridConfig.onRowInserted = (e) => {
            e.component.columnOption("locateCode", "allowEditing", false);
        };
        gridConfig.onRowRemoving = (e) => {
            $log.info('onRowRemoving', e);
            if (e.data.origBusinessUnit != this.userData.businessUnit) {
                e.cancel = true;
            } else {
                let defer = $.Deferred();
                this.deleteRow(e.data, defer);
                e.cancel = defer.promise();
            }
        };
        return gridConfig;
    }

    saveCriteria() {
        this.loadContractLocationRelList();
        this.gridClean = true;
    }

    cancelCriteria() {
        this.contractToLocationRelationGridData = angular.copy(this.originalContractToLocationRelationGridData);
        this.gridClean = true;
    }

    //Find Form Start

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this, true);
    }

    contractFindFormGridClickOK(selectedRow) {

        this.queryData.contract = selectedRow[0].contract;
    }

    contractFindFormGridClickOK(data) {
        angular.element('#contractQuery').modal('hide');
        let params = {
            "opToCritList": []
        };
        for (var i = 0; i < data.length; i++) {
            let exists = false;
            for (var j = 0; j < this.contractToLocationRelationGridData.length; j++) {
                exists = false;
                if (this.contractToLocationRelationGridData[j].contract == data[i].contract) {
                    exists = true;
                    break;
                }
            }
            //     if ( !exists ) {
            //         let param = {
            //             "operationCode": this.domain.currentSelectedOperationRecord.operationCode,
            //             "locateCode":  data[i].locateCode,
            //             "businessUnit":  this.userData.businessUnit,
            //             "loginId":       this.userData.loginId
            //         };
            //         params.opToCritList.push( param );
            //     }
            // }
            // this.dataService.saveMultipleContractToLocationRelation( params ).then( data2 =>{
            //     if ( data2.message ) {
            //         this.warningMessage = data2.message;
            //     } else {
            //         this.loadContractLocationRelList();
            //         getGridInstance( this.contractToLocationRelationGridContainer ).refresh();
            //     }
            // } );
        }
    }

    //Find Form End
}

export default contractToLocationRelationLocationCodeController;