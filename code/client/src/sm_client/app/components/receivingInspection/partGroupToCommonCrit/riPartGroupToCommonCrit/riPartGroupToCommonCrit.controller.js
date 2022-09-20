// LINT_TAG 548BDA17175AC5F5FD963BF443FF84F35C2E48A688024322AC1699B0C845C214
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../riPartGroupToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';
import { openWarehouseFindForm } from '../../../common/warehouseFindForm/warehouseFindForm.controller';

class RiPartGroupToCommonCritController extends PartGroupToCommonRelationController {
    constructor(riPartGroupToCommonCritService, dataService, $state, ripartgrouptocommonrelationdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('riPartGroupToCommonCrit', dataService, ripartgrouptocommonrelationdomain, riPartGroupToCommonCritService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.$compile = $compile;
        this.scope = $scope;
        this.riPartGroupToCommonCritListGridContainer = 'riPartGroupToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer';
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.riPartGroupToCommonCritService = riPartGroupToCommonCritService;
        this.domain = ripartgrouptocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        this.isScreenReadOnly = this.domain.accessType != 'E';
        this.originalGridData = [];
        this.riPartGroupToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.refreshMapSource();
        this.riPartGroupToCommonCritListGridConfig = this.getPartGroupToCommonCritGridConfig();
        this.relationDataEdited = false;
        this.gridcanupdate = !this.isScreenReadOnly;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('PART_GROUP_RECORD_CHANGED', function(event, arg) {
            self.loadCommonCritList();
        });
    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.riPartGroupToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        let currentPartGroupCode = this.domain.getCurrentPartGroupData();
        if (currentPartGroupCode) {
            let params = {
                "partGroup":    currentPartGroupCode.partGroup,
                "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? currentPartGroupCode.businessUnit : this.userData.businessUnit,
                "queryLbu":     this.domain.usingChildren
            };
            this.riPartGroupToCommonCritService.getRIPartGroupToCommonCriteriaList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    const modalElem = angular.element('#partGroupCritWarningModal');
                    modalElem.modal('show');
                } else {
                    this.riPartGroupToCommonCritListGridData = data.partGrpToCommCritList;
                    this.originalGridData = angular.copy(data.partGrpToCommCritList);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.riPartGroupToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.riPartGroupToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getPartGroupToCommonCritGridConfig() {
        const self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.riPartGroupToCommonCritService.getPartGroupToCommonCritListGridColumns(this.vari[0]);
        gridConfig['paging'] = {
            "pageSize": 10
        };
        gridConfig['height'] = 500;

        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results',
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.isScreenReadOnly,
        };

        gridConfig['onInitialized'] = (e) =>{
            if (!this.isNullOrEmpty(this.domain.partGroupToCommonRelationGridState)) {
                if (!this.isNullOrEmpty(this.domain.riPartGroupToCommonCritListGridData)) {
                    this.domain.partGroupToCommonRelationGridState.selectedRowKeys = this.domain.riPartGroupToCommonCritListGridData;
                }
                e.component.state(this.domain.partGroupToCommonRelationGridState);
            }
        };

        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
            let lastSelectedRow = self.currentSelectedRecord;
            let keys = dataGrid.getSelectedRowKeys();
            if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                e.component.selectRowsByIndexes(0);
            } else if (lastSelectedRow) {
                this.changeSelectedRow();
            }
            if (!this.isScreenReadOnly ) {
                this.initDragging(e.element, this);
            }
            let filter =  dataGrid.getCombinedFilter();
            let sortOptions =  dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
            this.mapSource.filter(filter ? filter : null);
            this.mapSource.sort(sortOptions ? sortOptions : null);
            this.domain.partGroupCritList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self_.domain.partGroupCritList = items;
                    });
            }
            this.domain.partGroupToCommonRelationGridState = e.component.state();
        };
        gridConfig['onRowClick'] = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.relationDataEdited) {
                this.currentSelectedRecord = e.data;
            }
            this.changeSelectedRow();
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
                                    const currentCritCodes = this.riPartGroupToCommonCritListGridData.map(crit => crit.critCode);
                                    if (currentCritCodes.includes(value)) {
                                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                                        angular.element('#partGroupCritWarningModal').modal('show');
                                    } else {
                                        if (options.data.critCode != value && (options.data.critCode != null && value != "")) {
                                            options.data.critCode = value;
                                            self.relationDataEdited = true;
                                        }
                                    }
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
                if (row.column && row.column.dataField && (row.column.dataField != 'critCode' && row.column.dataField != 'warehouse' && row.column.dataField != 'critCodeOrder')) {
                    row.cancel = true;
                } else if (row.data.businessUnit != this.userData.businessUnit) {
                    row.cancel = true;
                }
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            if (e.dataField == "critCode") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    const currentCritCodes = this.riPartGroupToCommonCritListGridData.map(crit => crit.critCode);
                    if (currentCritCodes.includes(args.value)) {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                        angular.element('#partGroupCritWarningModal').modal('show');
                    } else {
                        e.row.data.critCode = args.value;
                        self.relationDataEdited = true;
                    }
                };
            }
            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.min = -9999999999;
                e.editorOptions.max = 9999999999;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
        dataGrid.selectRows(this.currentSelectedRecord, false);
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
                draggingIndex = self.riPartGroupToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.riPartGroupToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.riPartGroupToCommonCritListGridData[targetIndex]);
                const changedCriterias = [];
                for (var dataIndex = 0; dataIndex < self.riPartGroupToCommonCritListGridData.length; dataIndex++) {
                    if ((self.riPartGroupToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.riPartGroupToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.riPartGroupToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                        changedCriterias.push(self.riPartGroupToCommonCritListGridData[dataIndex]);
                    }
                }
                self.riPartGroupToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.riPartGroupToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                changedCriterias.push(self.riPartGroupToCommonCritListGridData[targetIndex]);
                changedCriterias.push(self.riPartGroupToCommonCritListGridData[draggingIndex]);
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveRIPartGroupToCommonCritList(changedCriterias);
            }
        });
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = angular.copy(this.riPartGroupToCommonCritListGridData);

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

    openCommonCritGridFindForm(index) {
        let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.riPartGroupToCommonCritListGridData);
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
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.partGroup = this.domain.getCurrentPartGroupData().partGroup;
                this.relationDataEdited = true;
            } else {
                if (!this.isValidForMultipleInsert(selectedCriterias)) {
                    return;
                }
                const newCriterias = [];
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj = {
                        "critCode":         selectedCriterias[i].critCode,
                        "critDesc":         selectedCriterias[i].critDesc,
                        "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                        "origBusinessUnit": selectedCriterias[i].businessUnit,
                        "businessUnit":     this.userData.businessUnit,
                        "partGroup":        this.domain.getCurrentPartGroupData().partGroup,
                        "rStatus":          "A",
                        "isCreating":       true
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveRIPartGroupToCommonCritList(newCriterias);
            }
        }
    }

    saveRIPartGroupToCommonCritData() {
        if (this.isValidToSave()) {
            this.saveRIPartGroupToCommonCritList([ this.currentSelectedRecord ]);
        }
    }

    saveRIPartGroupToCommonCritList(criteriaList) {
        if (criteriaList && criteriaList.length > 0) {
            let params = {
                "partGrpToCommCritList": criteriaList,
                "partGroup":             this.domain.getCurrentPartGroupData().partGroup,
                "businessUnit":          this.userData.businessUnit
            };
            this.riPartGroupToCommonCritService.saveRIPartGroupToCommonCritData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#partGroupCritWarningModal').modal('show');
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    // activatePartGroupToCommonCritData(){
    //     let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
    //     let selectedCriterias = dataGrid.getSelectedRowsData();
    //     let criteriasToBeActivated = []
    //     if(selectedCriterias && selectedCriterias.length>0){
    //         for(let i=0;i<selectedCriterias.length ; i++){
    //             let criteriaObj ={
    //                 amAuditToCritPk: selectedCriterias[i].amCommToCritPk,
    //                 critCode: selectedCriterias[i].critCode,
    //                 critDesc: selectedCriterias[i].critDesc,
    //                 critCodeOrder: selectedCriterias[i].critCodeOrder,
    //                 origBusinessUnit: selectedCriterias[i].origBusinessUnit,
    //                 businessUnit: selectedCriterias[i].businessUnit,
    //                 partGroup: this.domain.getCurrentPartGroupData().partGroup,
    //                 rStatus: "A"
    //             }
    //             criteriasToBeActivated.push(criteriaObj)
    //         }
    //         let params = {
    //             auditPgrpToCommonCritList:criteriasToBeActivated ,
    //             partGroup: this.domain.getCurrentPartGroupData().partGroup,
    //             businessUnit: this.userData.businessUnit,
    //             parentBusinessUnit: this.userData.masterBusinessUnit,
    //             allowQueryLbuCodeMaint: this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
    //             loginId: this.userData.loginId,
    //             activateCriterias: true
    //         }
    //         this.riPartGroupToCommonCritService.saveRIPartGroupToCommonCritData(params).then(data =>{
    //             if(data.message){
    //                 this.warningMessage = this.getVariMessage(data.message);
    //                 angular.element('#partGroupCritWarningModal').modal('show');
    //             }
    //             else{
    //                 this.loadCommonCritList()
    //             }
    //         })
    //     }
    // }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivatePartGroupToCommonCritData();
                }
            });
    }

    deactivatePartGroupToCommonCritData() {
        let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();

        selectedCriteriaRelationToBeDeactivated.forEach(crit => {
            crit.isDeleting = true;
        });
        if (selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "partGrpToCommCritList": selectedCriteriaRelationToBeDeactivated,
                "partGroup":             this.domain.getCurrentPartGroupData().partGroup,
                "businessUnit":          this.userData.businessUnit,
            };
            this.riPartGroupToCommonCritService.saveRIPartGroupToCommonCritData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#partGroupCritWarningModal').modal('show');
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    addPartGroupCommonCrit() {
        const newPartGroupToCommonCrit = {
            "critCode":           '',
            "critDesc":           '',
            "passFailedRequired": false,
            "businessUnit":       this.userData.businessUnit,
            "origBusinessUnit":   this.userData.businessUnit,
            "partGroup":          this.domain.getCurrentPartGroupData().partGroup,
            "isCreating":         true
        };
        this.riPartGroupToCommonCritListGridData.push(newPartGroupToCommonCrit);
        this.refreshMapSource();
        let index = this.riPartGroupToCommonCritListGridData.length - 1;
        this.currentSelectedRecord =  this.riPartGroupToCommonCritListGridData[index];
        let datagrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
        datagrid.selectRowsByIndexes(index);
        datagrid.refresh();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
    }

    rowCancelChanges() {
        this.riPartGroupToCommonCritListGridData = angular.copy(this.originalGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.refreshMapSource();

        if (this.riPartGroupToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.riPartGroupToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    openWarehouseFindFormModal(index) {
        let dataGrid = getGridInstance(this.riPartGroupToCommonCritListGridContainer);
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

    isValidToSave() {
        if (this.isNullOrEmptyString(this.currentSelectedRecord.critCode)) {
            let warningMessage = this.vari[0].ENTER_VALID_COMMON_CRITERIA;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        if (this.riPartGroupToCommonCritListGridData.map(item => {
            return item.critCode;
        }).indexOf(this.currentSelectedRecord.critCode) != this.riPartGroupToCommonCritListGridData.map(item => {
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

        let exist = relationList.some(item => this.riPartGroupToCommonCritListGridData.some(item2 => item2.critCode == item.critCode));
        if (exist) {
            let warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }

        return true;
    }
}

export default RiPartGroupToCommonCritController;