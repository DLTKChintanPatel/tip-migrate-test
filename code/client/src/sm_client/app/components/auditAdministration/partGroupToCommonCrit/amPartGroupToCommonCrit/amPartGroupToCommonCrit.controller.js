// LINT_TAG 8C425926C8773901152B931D5A848A4C8992B6A1FA53EA0218109CB9FC51B188
'use strict';
import $log from 'hlog';
import PartGroupToCommonRelationController from '../amPartGroupToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class AmPartGroupToCommonCritController extends PartGroupToCommonRelationController {
    constructor(amPartGroupToCommonCritService, dataService, $state, ampartgrouptocommonrelationdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('amPartGroupToCommonCrit', dataService, ampartgrouptocommonrelationdomain, amPartGroupToCommonCritService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.$compile = $compile;
        this.scope = $scope;
        this.amPartGroupToCommonCritListGridContainer = 'amPartGroupToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer';
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.amPartGroupToCommonCritService = amPartGroupToCommonCritService;
        this.domain = ampartgrouptocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        if (this.userData.menuAccessMap.AMfrmAmPgrpToCrit389.accessType == "V") {
            this.isScreenReadOnly = true;
        }
        this.originalGridData = [];
        this.amPartGroupToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.refreshMapSource();
        this.amPartGroupToCommonCritListGridConfig = this.getPartGroupToCommonCritGridConfig();
        this.relationDataEdited = false;
        this.gridcanupdate = !this.isScreenReadOnly;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('PART_GROUP_RECORD_CHANGED', function(event, arg) {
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
            "store":    this.amPartGroupToCommonCritListGridData.slice(),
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
        let currentPartGroupCode = this.domain.getCurrentPartGroupData();
        if (currentPartGroupCode) {
            let params = {
                "partGroup":          currentPartGroupCode.partGroup,
                "rStatus":            "A",
                "activatedCriterias": !this.queryInactiveCriterias,
                "getAllRecords":      true,
                "businessUnit":       this.userData.businessUnit == this.userData.masterBusinessUnit ? currentPartGroupCode.businessUnit : this.userData.businessUnit,
                "queryLbu":           this.domain.usingChildren,
            };
            this.amPartGroupToCommonCritService.getAMPartGroupToCommonCriteriaList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    const modalElem = angular.element('#partGroupCritWarningModal');
                    modalElem.modal('show');
                } else {
                    this.amPartGroupToCommonCritListGridData = data.partGroupToCommonCritList;
                    this.originalGridData = angular.copy(data.partGroupToCommonCritList);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.amPartGroupToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.amPartGroupToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getPartGroupToCommonCritGridConfig() {
        const self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amPartGroupToCommonCritService.getPartGroupToCommonCritListGridColumns(this.vari[0]);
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
        let superOnContentReady = gridConfig['onContentReady'];
        gridConfig['onContentReady'] = (e) => {
            superOnContentReady(e);
            $log.info('onContentReady', e);
            let dataGrid = getGridInstance(this.amPartGroupToCommonCritListGridContainer);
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
                                // "onValueChanged": (e) => {
                                //     options.setValue(e.value);
                                //     self.relationDataEdited = true;
                                // },
                                "onFocusOut": (e) => {
                                    let value = e.component.option('value').toUpperCase();
                                    if (self.currentSelectedRecord.critCode != value) {
                                        const currentCritCodes = self.amPartGroupToCommonCritListGridData.map(crit => crit.critCode);
                                        if (currentCritCodes.includes(value)) {
                                            self.warningMessage = self.vari[0].DUPLICATE_CRITERIA_EXISTS;
                                            angular.element('#partGroupCritWarningModal').modal('show');
                                        } else {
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
            if (e.dataField == "critCode" && e.row && e.row.rowType == 'data') {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    const currentCritCodes = self.amPartGroupToCommonCritListGridData.map(crit => crit.critCode);
                    if (currentCritCodes.includes(args.value)) {
                        this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                        angular.element('#partGroupCritWarningModal').modal('show');
                    } else {
                        e.row.data.critCode = args.value;
                        self.relationDataEdited = true;
                    }
                };
            }

            if (e.dataField == 'critCodeOrder' && e.row && e.row.rowType == 'data') {
                e.editorOptions.maxLength = 10;
                e.editorOptions.onValueChanged = function (args) {
                    e.row.data.critCodeOrder = args.value;
                    self.relationDataEdited = true;
                };
            }
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amPartGroupToCommonCritListGridContainer);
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
                draggingIndex = self.amPartGroupToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.amPartGroupToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.amPartGroupToCommonCritListGridData[targetIndex]);
                const changedCriterias = [];
                for (var dataIndex = 0; dataIndex < self.amPartGroupToCommonCritListGridData.length; dataIndex++) {
                    if ((self.amPartGroupToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.amPartGroupToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.amPartGroupToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                        changedCriterias.push(self.amPartGroupToCommonCritListGridData[dataIndex]);
                    }
                }
                self.amPartGroupToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.amPartGroupToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                changedCriterias.push(self.amPartGroupToCommonCritListGridData[targetIndex]);
                changedCriterias.push(self.amPartGroupToCommonCritListGridData[draggingIndex]);
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveAMPartGroupToCommonCritList(changedCriterias);
            }
        });
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = angular.copy(this.amPartGroupToCommonCritListGridData);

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
        let dataGrid = getGridInstance(this.amPartGroupToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.amPartGroupToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'AM', false);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {
        angular.element('#commonCriteriaQuery').modal('hide');

        if (selectedCriterias && selectedCriterias.length) {
            const currentCritCodes = this.amPartGroupToCommonCritListGridData.map(crit => crit.critCode);
            const hasDuplicate = selectedCriterias.some(crit => currentCritCodes.includes(crit.critCode));

            if (hasDuplicate) {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element('#partGroupCritWarningModal').modal('show');
            } else if (!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.partGroup = this.domain.getCurrentPartGroupData().partGroup;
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
                        "partGroup":        this.domain.getCurrentPartGroupData().partGroup,
                        "rStatus":          "A"
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveAMPartGroupToCommonCritList(newCriterias);
            }
        }
    }

    saveAMPartGroupToCommonCritData() {
        this.currentSelectedRecord.whoModified = this.userData.loginId;
        this.currentSelectedRecord.dateModified = new Date();
        this.currentSelectedRecord.dateModified = this.frmtDateDetailedToDate(this.currentSelectedRecord.dateModified, true);
        this.saveAMPartGroupToCommonCritList([ this.currentSelectedRecord ]);
    }

    saveAMPartGroupToCommonCritList(criteriaList) {
        let params = {
            "auditPgrpToCommonCritList": criteriaList,
            "partGroup":                 this.domain.getCurrentPartGroupData().partGroup,
            "businessUnit":              this.userData.businessUnit,
            "parentBusinessUnit":        this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint":    this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "loginId":                   this.userData.loginId,
            "activateCriterias":         true
        };
        this.amPartGroupToCommonCritService.saveAMPartGroupToCommonCritData(params).then(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#partGroupCritWarningModal').modal('show');
                if (this.multiSelectCommonCritFindForm) {
                    this.loadCommonCritList();
                }
            } else {
                this.loadCommonCritList();
            }
        });
    }

    activatePartGroupToCommonCritData() {
        let dataGrid = getGridInstance(this.amPartGroupToCommonCritListGridContainer);
        let selectedCriterias = dataGrid.getSelectedRowsData();
        let criteriasToBeActivated = [];
        if (selectedCriterias && selectedCriterias.length > 0) {
            for (let i = 0;i < selectedCriterias.length ; i++) {
                let criteriaObj = {
                    "amAuditToCritPk":  selectedCriterias[i].amCommToCritPk,
                    "critCode":         selectedCriterias[i].critCode,
                    "critDesc":         selectedCriterias[i].critDesc,
                    "critCodeOrder":    selectedCriterias[i].critCodeOrder,
                    "origBusinessUnit": selectedCriterias[i].origBusinessUnit,
                    "businessUnit":     selectedCriterias[i].businessUnit,
                    "partGroup":        this.domain.getCurrentPartGroupData().partGroup,
                    "rStatus":          "A"
                };
                criteriasToBeActivated.push(criteriaObj);
            }
            let params = {
                "auditPgrpToCommonCritList": criteriasToBeActivated,
                "partGroup":                 this.domain.getCurrentPartGroupData().partGroup,
                "businessUnit":              this.userData.businessUnit,
                "parentBusinessUnit":        this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint":    this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "loginId":                   this.userData.loginId,
                "activateCriterias":         true
            };
            this.amPartGroupToCommonCritService.saveAMPartGroupToCommonCritData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#partGroupCritWarningModal').modal('show');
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
                    this.deactivatePartGroupToCommonCritData();
                }
            });
    }

    deactivatePartGroupToCommonCritData() {
        let dataGrid = getGridInstance(this.amPartGroupToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if (selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "auditPgrpToCommonCritList": selectedCriteriaRelationToBeDeactivated,
                "partGroup":                 this.domain.getCurrentPartGroupData().partGroup,
                "businessUnit":              this.userData.businessUnit,
                "parentBusinessUnit":        this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint":    this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "loginId":                   this.userData.loginId,
                "activateCriterias":         false
            };
            this.amPartGroupToCommonCritService.saveAMPartGroupToCommonCritData(params).then(data =>{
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
        let currentDate = new Date();
        const newPartGroupToCommonCrit = {
            "critCode":           '',
            "critDesc":           '',
            "passFailedRequired": false,
            "businessUnit":       this.userData.businessUnit,
            "origBusinessUnit":   this.userData.businessUnit,
            "partGroup":          this.domain.getCurrentPartGroupData().partGroup,
            "whoModified":        this.userData.loginId,
            "dateModified":       (currentDate.getMonth() + 1) + '/' +  currentDate.getDate() + '/' + currentDate.getFullYear()

        };
        this.amPartGroupToCommonCritListGridData.push(newPartGroupToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newPartGroupToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.refreshDataGrid();
    }

    rowCancelChanges() {
        this.amPartGroupToCommonCritListGridData = angular.copy(this.originalGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.refreshMapSource();

        if (this.amPartGroupToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.amPartGroupToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }

    refreshDataGrid() {
        let dataGrid = getGridInstance(this.amPartGroupToCommonCritListGridContainer);
        dataGrid.refresh();
    }
}

export default AmPartGroupToCommonCritController;
