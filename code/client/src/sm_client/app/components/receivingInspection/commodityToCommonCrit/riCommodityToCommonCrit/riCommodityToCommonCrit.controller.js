// LINT_TAG B756120ACCF5C5AB19CF9159DA3336F1287C5AE4FBF0DE9138685960B9958429
'use strict';
import $log from 'hlog';
import CommodityToCommonRelation from '../riCommodityToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openWarehouseFindForm } from '../../../common/warehouseFindForm/warehouseFindForm.controller';

class RiCommodityToCommonCritController extends CommodityToCommonRelation {
    constructor(riCommodityToCommonCritService, dataService, $state, ricommoditytocommonrelationdomain, $stateParams, $q, $scope, $compile, messageDialogBoxService) {
        super('riCommodityToCommonCrit', dataService, ricommoditytocommonrelationdomain, riCommodityToCommonCritService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.riCommodityToCommonCritListGridContainer = 'riCommodityToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer';
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.$compile = $compile;
        this.scope = $scope;
        this.riCommodityToCommonCritService = riCommodityToCommonCritService;
        this.domain = ricommoditytocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        if (this.domain.accessType == "V") {
            this.isScreenReadOnly = true;
        }
        this.originalGridData = [];
        this.riCommodityToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.refreshMapSource();
        this.riCommodityToCommonCritListGridConfig = this.getCommodityToCommonCritGridConfig();
        this.gridcanupdate = !this.isScreenReadOnly;
        this.relationDataEdited = false;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('COMMODITY_CHANGED', function(event, arg) {
            self.loadCommonCritList();
        });
    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.riCommodityToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        let currentCommodityCode = this.domain.getCurrentCommodityCodeData();
        if (currentCommodityCode && $('#commodityCode').val()) {
            let params = {
                "commRefNum":   currentCommodityCode.commRefNum,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? currentCommodityCode.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.riCommodityToCommonCritService.getCommodityToCommonCriteriaList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#commodityCritWarningModal').modal('show');
                } else {
                    this.riCommodityToCommonCritListGridData = data.riCommodityToCommList;
                    this.originalGridData = angular.copy(this.riCommodityToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.riCommodityToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.riCommodityToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getCommodityToCommonCritGridConfig() {
        const self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.riCommodityToCommonCritService.getCommodityToCommonCritListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "pageSize": 10
        };
        gridConfig['height'] = 500;

        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.isScreenReadOnly,
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
            let lastSelectedRow = self.currentSelectedRecord;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
            if (!this.isScreenReadOnly) {
                this.initDragging(e.element, this);
            }
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.domain.commodityCritList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self_.domain.commodityCritList = items;
                    });
            }
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (!this.relationDataEdited) {
                    this.currentSelectedRecord = e.data;
                }
                this.changeSelectedRow();
            }
        };
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('rowPrepared', e);
            if (e.rowType != 'data')
                return;
            e.rowElement.addClass('myRow').data('keyValue', e.key);
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'critCode') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.critCode) {
                            container.append(`${options.data.critCode} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openCommonCritGridFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.critCode,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    self.relationDataEdited = true;
                                },
                                "onFocusOut": (e) => {
                                    let value = e.component.option('value').toUpperCase();
                                    // const currentCritCodes = self.riCommodityToCommonCritListGridData.map(crit => crit.critCode);
                                    // if (currentCritCodes.includes(value)) {
                                    //     self.warningMessage = self.vari[0].DUPLICATE_CRITERIA_EXISTS;
                                    //     angular.element('#commodityCritWarningModal').modal('show');
                                    // }
                                    //  else {
                                    if (options.data.critCode != value && (options.data.critCode != null && value != "")) {
                                        options.data.critCode = value;
                                        self.relationDataEdited = true;
                                    }
                                    // }
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openCommonCritGridFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                } else if (col.dataField === 'warehouse') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.warehouse) {
                            container.append(`${options.data.warehouse} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.warehouse,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                    options.data.warehouse = e.value ? e.value.toUpperCase() : '';
                                    self.relationDataEdited = true;
                                },
                                "onFocusOut": (e) => {
                                    let value = e.component.option('value') ? e.component.option('value').toUpperCase() : '';
                                    if (options.data.warehouse != value && (options.data.warehouse != null && value != "")) {
                                        options.data.warehouse = value;
                                        self.relationDataEdited = true;
                                    }
                                }
                            });

                        if (options.data.businessUnit == self.userData.businessUnit && !self.isScreenReadOnly) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openWarehouseFindFormModal(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };
        gridConfig.onEditingStart = (row) => {
            if (this.currentSelectedRecord != row.data && this.relationDataEdited) {
                row.cancel = true;
            } else {
                this.currentSelectedRecord = row.data;
                this.oldData = angular.copy(this.currentSelectedRecord);
                this.changeSelectedRow();
                row.cancel = false;
                if (row.column && row.column.dataField && (row.column.dataField != 'critCode' && row.column.dataField != 'warehouse')) {
                    row.cancel = true;
                } else if (row.data.businessUnit != this.userData.businessUnit) {
                    row.cancel = true;
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            // if (e.dataField == "critCode") {
            //     e.editorOptions.onValueChanged = (args) => {
            //         $log.info('onValueChanged', args);
            //         const currentCritCodes = this.riCommodityToCommonCritListGridData.map(crit => crit.critCode);
            //         if (currentCritCodes.includes(args.value)) {
            //             this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            //             angular.element('#commodityCritWarningModal').modal('show');
            //         } else {
            //             e.row.data.critCode = args.value;
            //             self.relationDataEdited = true;
            //         }
            //     };
            // }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
        dataGrid.selectRows(this.currentSelectedRecord, false);
    }

    oneIfNull(x) {
        if (x === null || x === undefined || x === '') {
            return 1;
        } else {
            return x;
        }
    }

    initDragging($gridElement, self) {
        $gridElement.find('.myRow').draggable({
            "cursor": "move",
            "helper": 'clone',
            "start":  function(event, ui) {
                var $originalRow = $(this),
                    $clonedRow = ui.helper;
                var $originalRowCells = $originalRow.children(),
                    $clonedRowCells = $clonedRow.children();
                for (var i = 0; i < $originalRowCells.length; i++)
                    $($clonedRowCells.get(i)).width($($originalRowCells.get(i)).width());
                $clonedRow
                    .width($originalRow.width())
                    .addClass('drag-helper');
            }
        });
        $gridElement.find('.myRow').droppable({
            "drop": function(event, ui) {
                let draggingRowKey = ui.draggable.data("keyValue");
                let targetRowKey = $(event.target).data("keyValue");
                let draggingIndex = null;
                let targetIndex = null;
                draggingIndex = self.riCommodityToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.riCommodityToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = self.oneIfNull(draggingRowKey.critCodeOrder);
                targetSequence = self.oneIfNull(targetRowKey.critCodeOrder);
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.riCommodityToCommonCritListGridData[targetIndex]);

                const changedCriterias = [];
                for (var dataIndex = 0; dataIndex < self.riCommodityToCommonCritListGridData.length; dataIndex++) {
                    let item = self.riCommodityToCommonCritListGridData[dataIndex];
                    let order = self.oneIfNull(item.critCodeOrder);
                    if (order > Math.min(targetSequence, draggingSequence) && order < Math.max(targetSequence, draggingSequence)) {
                        if (draggingDirection > 0 || order > 1) {
                            item.critCodeOrder = order + draggingDirection;
                        }
                        changedCriterias.push(item);
                    }
                }
                let moveToCritCodeOrder = self.oneIfNull(moveTo.critCodeOrder);
                if (moveToCritCodeOrder > 1 || draggingDirection > 0) {
                    self.riCommodityToCommonCritListGridData[targetIndex].critCodeOrder = moveToCritCodeOrder + draggingDirection;
                }
                self.riCommodityToCommonCritListGridData[draggingIndex].critCodeOrder = moveToCritCodeOrder;
                changedCriterias.push(self.riCommodityToCommonCritListGridData[targetIndex]);
                changedCriterias.push(self.riCommodityToCommonCritListGridData[draggingIndex]);
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveCommodityToCommonCritList(changedCriterias);
            }
        });
    }

    openCommonCritGridFindForm(index) {
        let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.riCommodityToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'RI', false);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {
        angular.element('#commonCriteriaQuery').modal('hide');

        if (selectedCriterias && selectedCriterias.length) {
            if (!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                // this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.commRefNum = this.domain.getCurrentCommodityCodeData().commRefNum;
                this.relationNewRecord = true;
                this.relationDataEdited = true;
            } else {
                if (!this.isValidForMultipleInsert(selectedCriterias)) {
                    return;
                }
                const newCriterias = [];
                const maxCritCodeOrder = this.getMaxCritCodeOrder();
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj = {
                        "critCode":         selectedCriterias[i].critCode,
                        "critDesc":         selectedCriterias[i].critDesc,
                        "critCodeOrder":    maxCritCodeOrder + 1 + i,
                        "origBusinessUnit": selectedCriterias[i].businessUnit,
                        "businessUnit":     this.userData.businessUnit,
                        "commRefNum":       this.domain.getCurrentCommodityCodeData().commRefNum,
                        "rStatus":          "A",
                        "isCreating":       true
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveCommodityToCommonCritList(newCriterias);
            }
        }
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = angular.copy(this.riCommodityToCommonCritListGridData);

        this.multiSelectCommonCritFindForm = true;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'RI', true);
    }

    clearFields() {
        this.commonCritDescription = "";
        this.commonCritCode = "";
    }

    closeCommonCritQueryModal() {
        this.clearFields();
    }

    commonCritGridClickCancel() {
        angular.element('#commonCriteriaQueryModal1').modal('hide');
    }

    saveCommodityToCommonCritData() {
        if (this.isValidToSave()) {
            this.saveCommodityToCommonCritList([ this.currentSelectedRecord ]);
        }
    }

    saveCommodityToCommonCritList(criteriaList) {
        let params = {
            "riCommodityToCommList": criteriaList,
            "commRefNum":            this.domain.getCurrentCommodityCodeData().commRefNum,
            "businessUnit":          this.userData.businessUnit,
        };
        this.riCommodityToCommonCritService.saveCommodityToCommonCritData(params).then(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#commodityCritWarningModal').modal('show');
            } else {
                this.relationDataEdited = false;
                this.loadCommonCritList();
            }
        });
    }

    // activateCommodityToCommonCritData(){
    //     let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
    //     let selectedCriterias = dataGrid.getSelectedRowsData();
    //     let criteriasToBeActivated = []
    //     for(let i=0;i<selectedCriterias.length ; i++){
    //         let criteriaObj ={
    //             amCommToCritPk: selectedCriterias[i].amCommToCritPk,
    //             critCode: selectedCriterias[i].critCode,
    //             critDesc: selectedCriterias[i].critDesc,
    //             critCodeOrder: selectedCriterias[i].critCodeOrder,
    //             origBusinessUnit: selectedCriterias[i].origBusinessUnit,
    //             businessUnit: selectedCriterias[i].businessUnit,
    //             commRefNum: this.domain.getCurrentCommodityCodeData().commRefNum,
    //             rStatus: "A"
    //         }
    //         criteriasToBeActivated.push(criteriaObj)
    //     }
    //     let params = {
    //         auditCommodityCodeToCommonCritList:criteriasToBeActivated ,
    //         commRefNum: this.domain.getCurrentCommodityCodeData().commRefNum,
    //         businessUnit: this.userData.businessUnit,
    //         parentBusinessUnit: this.userData.masterBusinessUnit,
    //         allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
    //         loginId: this.userData.loginId,
    //         activateCriterias: true
    //     }
    //     this.riCommodityToCommonCritService.saveCommodityToCommonCritData(params).then(data =>{
    //         if(data.message){
    //             this.warningMessage = this.getVariMessage(data.message);
    //             angular.element('#commodityCritWarningModal').modal('show');
    //         }
    //         else{
    //             this.relationDataEdited = false;
    //             this.loadCommonCritList()
    //         }
    //     })
    // }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateCommodityToCommonCritData();
                }
            });
    }

    deactivateCommodityToCommonCritData() {
        let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();

        selectedCriteriaRelationToBeDeactivated.forEach(crit => {
            crit.isDeleting = true;
        });

        if (selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "riCommodityToCommList": selectedCriteriaRelationToBeDeactivated,
                "commRefNum":            this.domain.getCurrentCommodityCodeData().commRefNum,
                "businessUnit":          this.userData.businessUnit
            };
            this.riCommodityToCommonCritService.saveCommodityToCommonCritData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#commodityCritWarningModal').modal('show');
                } else {
                    this.relationDataEdited = false;
                    this.loadCommonCritList();
                }
            });
        }
    }

    getMaxCritCodeOrder () {
        let maxCritCodeOrder = 0;
        for (let item of this.riCommodityToCommonCritListGridData) {
            maxCritCodeOrder = Math.max(maxCritCodeOrder, this.oneIfNull(item.critCodeOrder));
        }
        return maxCritCodeOrder;
    }

    addCommodityCommonCrit() {
        const newCommodityToCommonCrit = {
            "critCode":         '',
            "critDesc":         '',
            "critCodeOrder":    this.getMaxCritCodeOrder() + 1,
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "commRefNum":       this.domain.getCurrentCommodityCodeData().commRefNum,
            "rStatus":          "A",
            "isCreating":       true
        };

        this.riCommodityToCommonCritListGridData.push(newCommodityToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newCommodityToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.refreshGrid();
    }

    rowCancelChanges() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.riCommodityToCommonCritListGridData = angular.copy(this.originalGridData);
        this.refreshMapSource();

        if (this.riCommodityToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.riCommodityToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    openWarehouseFindFormModal(index) {
        let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }

    warehouseFindFormGridClickOK(rowData) {
        angular.element('#warehouseQuery').modal('hide');
        if (rowData) {
            this.currentSelectedRecord.warehouse = rowData.warehouse;
            this.relationDataEdited = true;
        }
    }

    refreshGrid() {
        let dataGrid = getGridInstance(this.riCommodityToCommonCritListGridContainer);
        dataGrid.refresh();
    }

    isValidToSave() {
        if (this.isNullOrEmptyString(this.currentSelectedRecord.critCode)) {
            let warningMessage = this.vari[0].ENTER_VALID_COMMON_CRITERIA;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (this.riCommodityToCommonCritListGridData.map(item => {
            return item.critCode;
        }).indexOf(this.currentSelectedRecord.critCode) != this.riCommodityToCommonCritListGridData.map(item => {
            return item.critCode;
        }).lastIndexOf(this.currentSelectedRecord.critCode)) {
            let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }

        let exist = relationList.some(item => this.riCommodityToCommonCritListGridData.some(item2 => item2.critCode == item.critCode));
        if (exist) {
            let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }
}

export default RiCommodityToCommonCritController;