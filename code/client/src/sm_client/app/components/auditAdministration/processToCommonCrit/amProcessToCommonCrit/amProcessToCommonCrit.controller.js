// LINT_TAG 3C592C3641CBD14D753EBA56229818B0D15FAD0EF3147C5B0CB6015E709F4DFB
'use strict';
import $log from 'hlog';
import ProcessToCommonRelation from '../amProcessToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridSelectRows, gridSaveEditData, gridGetRowIndexByKey, gridGetSelectedRowsDataAll } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class AmProcessToCommonCritController extends ProcessToCommonRelation {
    constructor(amProcessToCommonCritService, dataService, $state, amprocesstocommonrelationdomain, $stateParams, $q, $scope, $compile, messageDialogBoxService) {
        super('amProcessToCommonCrit', dataService, amprocesstocommonrelationdomain, amProcessToCommonCritService, $state, $stateParams, $q, $scope);
        // super.activate();
        this.$compile = $compile;
        this.scope = $scope;
        this.amProcessToCommonCritListGridContainer = 'amProcessToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer';
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.amProcessToCommonCritService = amProcessToCommonCritService;
        this.domain = amprocesstocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        if (this.userData.menuAccessMap.AMfrmAmProcToCrit389.accessType == "V") {
            this.isScreenReadOnly = true;
        }
        this.amProcessToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.amProcessToCommonCritListGridData.slice(),
            "paginate": false
        });

        this.amProcessToCommonCritListGridConfig = this.getProcessToCommonCritGridConfig();
        this.relationDataEdited = false;
        this.gridcanupdate = !this.isScreenReadOnly;

        this.loadCommonCritList();
        var self = this;
        $scope.$on('PROCESS_CHANGED', function(event, arg) {
            self.loadCommonCritList();
        });

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.relationDataEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    refreshMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.amProcessToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectCommonCritFindForm = false;
        let currentProcessCode = this.domain.getCurrentProcessCodeData();
        if (currentProcessCode) {
            let params = {
                "processCode":            currentProcessCode.processCode,
                "businessUnit":           this.userData.businessUnit,
                "parentBusinessUnit":     this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint": this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "activatedCriterias":     !this.queryInactiveCriterias,
                "getAllRecords":          true,
                "queryLbu":               this.domain.usingChildren,
            };
            this.amProcessToCommonCritService.getAmProcessToCommonCriteriaList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#processCodeCritWarningModal').modal('show');
                } else {
                    this.amProcessToCommonCritListGridData = data.processCodesToCommonCritList;
                    this.originalGridData = angular.copy(this.amProcessToCommonCritListGridData);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.amProcessToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.amProcessToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getProcessToCommonCritGridConfig() {
        const self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amProcessToCommonCritService.getProcessToCommonCritListGridColumns(this.vari[0]);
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
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);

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
            this.domain.processCritList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self_.domain.processCritList = items;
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
                                    let value = e.component.option('value').toUpperCase();
                                    const currentCritCodes = self.amProcessToCommonCritListGridData.map(crit => crit.critCode);
                                    if (currentCritCodes.includes(value) && !self.isNullOrEmptyString(value)) {
                                        self.warningMessage = self.vari[0].DUPLICATE_CRITERIA_EXISTS;
                                        angular.element('#processCodeCritWarningModal').modal('show');
                                    } else {
                                        options.data.critCode = value;
                                        self.relationDataEdited = true;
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
                }
            });
        };
        gridConfig.onEditingStart = (row) => {
            if (this.currentSelectedRecord != row.data && this.relationDataEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                this.currentSelectedRecord = row.data;
                this.oldData = angular.copy(this.currentSelectedRecord);
                this.changeSelectedRow();
                row.cancel = false;
            }
        };
        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);
            // if (e.dataField == "critCode") {
            //     e.editorOptions.onValueChanged = (args) => {
            //         $log.info('onValueChanged', args);
            //         const currentCritCodes = this.amProcessToCommonCritListGridData.map(crit => crit.critCode);
            //         if (currentCritCodes.includes(args.value)) {
            //             this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            //             angular.element('#processCodeCritWarningModal').modal('show');
            //         } else {
            //             e.row.data.critCode = args.value;
            //             self.relationDataEdited = true;
            //         }
            //     };
            // }
            if (e.dataField == 'critCodeOrder') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };

        return gridConfig;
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
                draggingIndex = self.amProcessToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.amProcessToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.amProcessToCommonCritListGridData[targetIndex]);
                const changedCriterias = [];
                for (var dataIndex = 0; dataIndex < self.amProcessToCommonCritListGridData.length; dataIndex++) {
                    if ((self.amProcessToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.amProcessToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.amProcessToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                        changedCriterias.push(self.amProcessToCommonCritListGridData[dataIndex]);
                    }
                }
                self.amProcessToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.amProcessToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                changedCriterias.push(self.amProcessToCommonCritListGridData[targetIndex]);
                changedCriterias.push(self.amProcessToCommonCritListGridData[draggingIndex]);
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveProcessToCommonCritList(changedCriterias);
            }
        });
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);
        dataGrid.selectRows(this.currentSelectedRecord, false);
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = angular.copy(this.amProcessToCommonCritListGridData);

        this.multiSelectCommonCritFindForm = true;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'AM', true);
    }

    clearFields() {
        this.commonCritDescription = "";
        this.commonCritCode = "";
    }

    closeCommonCritQueryModal() {
        this.clearFields();
    }

    openCommonCritGridFindForm(index) {
        let dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.amProcessToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'AM', false);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {
        angular.element('#commonCriteriaQuery').modal('hide');

        if (selectedCriterias && selectedCriterias.length) {
            const currentCritCodes = this.amProcessToCommonCritListGridData.map(crit => crit.critCode);
            const hasDuplicate = selectedCriterias.some(crit => currentCritCodes.includes(crit.critCode));

            if (hasDuplicate) {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element('#processCodeCritWarningModal').modal('show');
            } else if (!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.processCode = this.domain.getCurrentProcessCodeData().processCode;
                this.relationDataEdited = true;
            } else {
                const newCriterias = [];
                for (let i = 0;i < selectedCriterias.length ; i++) {
                    let criteriaObj = {
                        "critCode":         selectedCriterias[i].critCode,
                        "critDesc":         selectedCriterias[i].critDesc,
                        "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                        "origBusinessUnit": selectedCriterias[i].businessUnit,
                        "businessUnit":     this.userData.businessUnit,
                        "processCode":      this.domain.getCurrentProcessCodeData().processCode,
                        "rStatus":          "A"
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveProcessToCommonCritList(newCriterias);
            }
        }
    }

    saveProcessToCommonCritData() {
        this.saveProcessToCommonCritList([ this.currentSelectedRecord ]);
    }

    saveProcessToCommonCritList(criteriaList) {
        let params = {
            "auditProcessCodeToCommonCritList": criteriaList,
            "processCode":                      this.domain.getCurrentProcessCodeData().processCode,
            "businessUnit":                     this.userData.businessUnit,
            "parentBusinessUnit":               this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint":           this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "loginId":                          this.userData.loginId,
            "activateCriterias":                true
        };
        this.amProcessToCommonCritService.saveProcessToCommonCritData(params).then(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#processCodeCritWarningModal').modal('show');
                if (this.multiSelectCommonCritFindForm) {
                    this.loadCommonCritList();
                }
            } else {
                this.loadCommonCritList();
            }
        });
    }

    activateProcessToCommonCritData() {
        let dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        if (selectedCriterias && selectedCriterias.length > 0) {
            let criteriasToBeActivated = [];
            for (let i = 0;i < selectedCriterias.length ; i++) {
                let criteriaObj = {
                    "amProcessToCritPk": selectedCriterias[i].amProcessToCritPk,
                    "critCode":          selectedCriterias[i].critCode,
                    "critDesc":          selectedCriterias[i].critDesc,
                    "critCodeOrder":     selectedCriterias[i].critCodeOrder,
                    "origBusinessUnit":  selectedCriterias[i].origBusinessUnit,
                    "businessUnit":      selectedCriterias[i].businessUnit,
                    "processCode":       this.domain.getCurrentProcessCodeData().processCode,
                    "rStatus":           "A"
                };
                criteriasToBeActivated.push(criteriaObj);
            }
            let params = {
                "auditProcessCodeToCommonCritList": criteriasToBeActivated,
                "processCode":                      this.domain.getCurrentProcessCodeData().processCode,
                "businessUnit":                     this.userData.businessUnit,
                "parentBusinessUnit":               this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint":           this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "loginId":                          this.userData.loginId,
                "activateCriterias":                true
            };
            this.amProcessToCommonCritService.saveProcessToCommonCritData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#processCodeCritWarningModal').modal('show');
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    openDeleteConfirmationModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deactivateProcessToCommonCritData();
                }
            });
    }

    deactivateProcessToCommonCritData() {
        let dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if ( selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "auditProcessCodeToCommonCritList": selectedCriteriaRelationToBeDeactivated,
                "processCode":                      this.domain.getCurrentProcessCodeData().processCode,
                "businessUnit":                     this.userData.businessUnit,
                "parentBusinessUnit":               this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint":           this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "loginId":                          this.userData.loginId,
                "activateCriterias":                false
            };
            this.amProcessToCommonCritService.saveProcessToCommonCritData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#processCodeCritWarningModal').modal('show');
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    addProcessToCommonCrit() {
        const newProcessToCommonCrit = {
            "critCode":         '',
            "critDesc":         '',
            "critCodeOrder":    '',
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
            "processCode":      this.domain.getCurrentProcessCodeData().processCode,
            "rStatus":          "A"
        };

        this.amProcessToCommonCritListGridData.push(newProcessToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newProcessToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.refreshDataGrid();
    }

    rowCancelChanges() {
        this.amProcessToCommonCritListGridData = angular.copy(this.originalGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.refreshMapSource();

        if (this.amProcessToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.amProcessToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    refreshDataGrid() {
        let dataGrid = getGridInstance(this.amProcessToCommonCritListGridContainer);
        dataGrid.refresh();
    }
}

export default AmProcessToCommonCritController;