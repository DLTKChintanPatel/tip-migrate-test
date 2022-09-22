// LINT_TAG DAC4A09318F804779C04F258A41B8C94580E5A0FF7DAF0DCDD0B8D62C49DF763
'use strict';
import $log from 'hlog';
import AuditTypeToCommonRelationController from '../amAuditTypeToCommonRelation.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from '../../../grid/grid.controller';
import { openCommonCriteriaFindForm } from '../../../common/commonCriteriaFindForm/commonCriteriaFindForm.controller';

class AmAuditTypeToCommonCritController extends AuditTypeToCommonRelationController {
    constructor(amAuditTypeToCommonCritService, dataService, $state, amaudittypetocommonrelationdomain, $stateParams, $q, $scope, $timeout, $compile, messageDialogBoxService) {
        super('amAuditTypeToCommonCrit', dataService, amaudittypetocommonrelationdomain, amAuditTypeToCommonCritService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.$compile = $compile;
        this.scope = $scope;
        this.amAuditTypeToCommonCritListGridContainer = 'amAuditTypeToCommonCritListGridContainer';
        this.commonCritListGridContainer = 'commonCritListGridContainer';
        this.dataService = dataService;
        this.queryInactiveCriterias = false;
        this.isScreenReadOnly = false;
        this.amAuditTypeToCommonCritService = amAuditTypeToCommonCritService;
        this.domain = amaudittypetocommonrelationdomain;
        this.messageDialogBoxService = messageDialogBoxService;
        this.userData = this.dataService.getUser().getUserData();
        if (this.userData.menuAccessMap.AMfrmAmAuditToCrit389.accessType == "V") {
            this.isScreenReadOnly = true;
        }
        this.originalGridData = [];
        this.amAuditTypeToCommonCritListGridData = [];
        this.commonCritListGridData = [];
        this.relatedCriteriaCodeList = [];
        this.refreshMapSource();
        this.amAuditTypeToCommonCritListGridConfig = this.getAuditTypeToCommonCritGridConfig();
        this.relationDataEdited = false;
        this.gridcanupdate = !this.isScreenReadOnly;
        this.loadCommonCritList();
        var self = this;
        $scope.$on('AUDIT_TYPE_RECORD_CHANGED', function(event, arg) {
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
            "store":    this.amAuditTypeToCommonCritListGridData.slice(),
            "paginate": false
        });
    }

    getActiveInactiveCriterias() {
        this.loadCommonCritList();
    }

    loadCommonCritList() {
        let currentAuditTypeCode = this.domain.getCurrentAuditTypeCodeData();
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.multiSelectCommonCritFindForm = false;
        if (currentAuditTypeCode) {
            let params = {
                "auditTypeCode":      currentAuditTypeCode.auditTypeCode,
                "rStatus":            "A",
                "activatedCriterias": !this.queryInactiveCriterias,
                "getAllRecords":      true,
                "queryLbu":           this.domain.usingChildren,
                "businessUnit":       this.userData.businessUnit == this.userData.masterBusinessUnit ? currentAuditTypeCode.businessUnit : this.userData.businessUnit,
            };
            this.amAuditTypeToCommonCritService.getAuditTypeToCommonCriteriaList(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    const modalElem = angular.element('#auditTypeCritWarningModal');
                    modalElem.modal('show');
                } else {
                    this.amAuditTypeToCommonCritListGridData = data.auditTypeToCommonCritList;
                    this.originalGridData = angular.copy(data.auditTypeToCommonCritList);
                    this.refreshMapSource();
                    this.relationDataEdited = false;
                    if (this.amAuditTypeToCommonCritListGridData.length) {
                        this.currentSelectedRecord = this.amAuditTypeToCommonCritListGridData[0];
                        this.changeSelectedRow();
                    }
                }
            });
        }
    }

    getAuditTypeToCommonCritGridConfig() {
        const self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.amAuditTypeToCommonCritService.getAuditTypeToCommonCritListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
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
            this.domain.auditTypeCritList = this.mapSource.store()._array;
            // dataGrid.filter(filter);
            let self_ = this;
            if (filter || sortOptions) {
                this.mapSource.load()
                    .done(function (items) {
                        $log.info('My filtered datasource', items);

                        self_.domain.auditTypeCritList = items;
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
                                "onValueChanged": (e) => {
                                    let value = e.component.option('value').toUpperCase();
                                    let currentCritCodes = self.amAuditTypeToCommonCritListGridData ? self.amAuditTypeToCommonCritListGridData.map(crit => crit.critCode) : "";
                                    if (currentCritCodes.includes(value) && !self.isNullOrEmptyZeroAsNotNull(value)) {
                                        self.warningMessage = self.vari[0].DUPLICATE_CRITERIA_EXISTS;
                                        self.messageDialogBoxService.show(self.warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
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
            //         const currentCritCodes = this.amAuditTypeToCommonCritListGridData.map(crit => crit.critCode);
            //         if (currentCritCodes.includes(args.value)) {
            //             this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
            //             angular.element('#auditTypeCritWarningModal').modal('show');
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

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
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
                draggingIndex = self.amAuditTypeToCommonCritListGridData.indexOf(draggingRowKey);
                targetIndex = self.amAuditTypeToCommonCritListGridData.indexOf(targetRowKey);
                let draggingSequence = null;
                let targetSequence = null;
                draggingSequence = draggingRowKey.critCodeOrder;
                targetSequence = targetRowKey.critCodeOrder;
                var  draggingDirection = (targetSequence < draggingSequence) ? 1 : -1;
                var moveTo = angular.copy(self.amAuditTypeToCommonCritListGridData[targetIndex]);

                const changedCriterias = [];
                for (var dataIndex = 0; dataIndex < self.amAuditTypeToCommonCritListGridData.length; dataIndex++) {
                    if ((self.amAuditTypeToCommonCritListGridData[dataIndex].critCodeOrder > Math.min(targetSequence, draggingSequence)) && (self.amAuditTypeToCommonCritListGridData[dataIndex].critCodeOrder < Math.max(targetSequence, draggingSequence))) {
                        self.amAuditTypeToCommonCritListGridData[dataIndex].critCodeOrder += draggingDirection;
                        changedCriterias.push(self.amAuditTypeToCommonCritListGridData[dataIndex]);
                    }
                }
                self.amAuditTypeToCommonCritListGridData[targetIndex].critCodeOrder += draggingDirection;
                self.amAuditTypeToCommonCritListGridData[draggingIndex].critCodeOrder = moveTo.critCodeOrder;
                changedCriterias.push(self.amAuditTypeToCommonCritListGridData[targetIndex]);
                changedCriterias.push(self.amAuditTypeToCommonCritListGridData[draggingIndex]);
                $gridElement.dxDataGrid("instance").refresh();
                $gridElement.dxDataGrid("instance").repaint();
                self.saveAuditTypeToCommonCritList(changedCriterias);
            }
        });
    }

    openCommonCritQueryModal() {
        this.gridDataCopyBeforeInserting = angular.copy(this.amAuditTypeToCommonCritListGridData);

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
        let dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
        this.locationGridKey = dataGrid.getKeyByRowIndex(index);
        if ((this.relationDataEdited || this.relationNewRecord) && this.currentSelectedRecord != this.locationGridKey) {
            return;
        }
        this.gridDataCopyBeforeInserting = angular.copy(this.amAuditTypeToCommonCritListGridData);
        this.oldRecord = this.locationGridKey;

        this.multiSelectCommonCritFindForm = false;
        angular.element('#commonCriteriaQuery').modal('show');
        openCommonCriteriaFindForm(this, 'AM', false);
    }

    commonCriteriaFindFormGridClickOK (selectedCriterias) {
        angular.element('#commonCriteriaQuery').modal('hide');

        if (selectedCriterias && selectedCriterias.length) {
            const currentCritCodes = this.amAuditTypeToCommonCritListGridData.map(crit => crit.critCode);
            const hasDuplicate = selectedCriterias.some(crit => currentCritCodes.includes(crit.critCode));

            if (hasDuplicate) {
                this.warningMessage = this.vari[0].DUPLICATE_CRITERIA_EXISTS;
                angular.element('#auditTypeCritWarningModal').modal('show');
            } else if (!this.multiSelectCommonCritFindForm) {
                this.locationGridKey.critCode = selectedCriterias[0].critCode;
                this.locationGridKey.critDesc = selectedCriterias[0].critDesc;
                this.locationGridKey.critCodeOrder = selectedCriterias[0].critCodeOrder;
                this.locationGridKey.businessUnit = this.userData.businessUnit;
                this.locationGridKey.origBusinessUnit = selectedCriterias[0].businessUnit;
                this.locationGridKey.rStatus = 'A';
                this.locationGridKey.auditTypeCode = this.domain.getCurrentAuditTypeCodeData().auditTypeCode;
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
                        "auditTypeCode":    this.domain.getCurrentAuditTypeCodeData().auditTypeCode,
                        "rStatus":          "A"
                    };
                    newCriterias.push(criteriaObj);
                }

                this.saveAuditTypeToCommonCritList(newCriterias);
            }
        }
    }

    showWarningMessage(messageKey) {
        this.warningMessage = this.getVariMessage(messageKey);
        angular.element('#auditTypeCritWarningModal').modal('show');
    }

    hasDuplicateCritCode() {
        const currentCritCodes = this.amAuditTypeToCommonCritListGridData.map(crit => crit.critCode);
        return (new Set(currentCritCodes)).size !== currentCritCodes.length;
    }

    saveAuditTypeToCommonCritData() {
        if (this.hasDuplicateCritCode()) {
            this.showWarningMessage("DUPLICATE_CRITERIA_EXISTS");
        } else {
            this.saveAuditTypeToCommonCritList([ this.currentSelectedRecord ]);
        }
    }

    saveAuditTypeToCommonCritList(criteriaList) {
        let params = {
            "auditAuditTypeToCommonCritList": criteriaList,
            "auditTypeCode":                  this.domain.getCurrentAuditTypeCodeData().auditTypeCode,
            "businessUnit":                   this.userData.businessUnit,
            "parentBusinessUnit":             this.userData.masterBusinessUnit,
            "allowQueryLbuCodeMaint":         this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
            "loginId":                        this.userData.loginId,
            "activateCriterias":              true
        };
        this.amAuditTypeToCommonCritService.saveAuditTypeToCommonCritData(params).then(data =>{
            if (data.message) {
                this.warningMessage = this.getVariMessage(data.message);
                angular.element('#auditTypeCritWarningModal').modal('show');
                if (this.multiSelectCommonCritFindForm) {
                    this.loadCommonCritList();
                }
            } else {
                this.loadCommonCritList();
            }
        });
    }

    activateAuditTypeToCommonCritData() {
        let dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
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
                    "auditTypeCode":    this.domain.getCurrentAuditTypeCodeData().auditTypeCode,
                    "rStatus":          "A"
                };
                criteriasToBeActivated.push(criteriaObj);
            }
            let params = {
                "auditAuditTypeToCommonCritList": criteriasToBeActivated,
                "auditTypeCode":                  this.domain.getCurrentAuditTypeCodeData().auditTypeCode,
                "businessUnit":                   this.userData.businessUnit,
                "parentBusinessUnit":             this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint":         this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "loginId":                        this.userData.loginId,
                "activateCriterias":              true
            };
            this.amAuditTypeToCommonCritService.saveAuditTypeToCommonCritData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#auditTypeCritWarningModal').modal('show');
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
                    this.deactivateAuditTypeToCommonCritData();
                }
            });
    }

    deactivateAuditTypeToCommonCritData() {
        let dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
        let selectedCriteriaRelationToBeDeactivated = dataGrid.getSelectedRowsData();
        if (selectedCriteriaRelationToBeDeactivated &&  selectedCriteriaRelationToBeDeactivated.length > 0 && selectedCriteriaRelationToBeDeactivated[0].businessUnit == this.userData.businessUnit) {
            let params = {
                "auditAuditTypeToCommonCritList": selectedCriteriaRelationToBeDeactivated,
                "auditTypeCode":                  this.domain.getCurrentAuditTypeCodeData().auditTypeCode,
                "businessUnit":                   this.userData.businessUnit,
                "parentBusinessUnit":             this.userData.masterBusinessUnit,
                "allowQueryLbuCodeMaint":         this.userData.consolidatedSecurityGroup.allowQueryLbuCodeMaint,
                "loginId":                        this.userData.loginId,
                "activateCriterias":              false
            };
            this.amAuditTypeToCommonCritService.saveAuditTypeToCommonCritData(params).then(data =>{
                if (data.message) {
                    this.warningMessage = this.getVariMessage(data.message);
                    angular.element('#auditTypeCritWarningModal').modal('show');
                } else {
                    this.loadCommonCritList();
                }
            });
        }
    }

    addAuditTypeCommonCrit() {
        const newAuditTypeToCommonCrit = {
            "critCode":           '',
            "critDesc":           '',
            "passFailedRequired": false,
            "businessUnit":       this.userData.businessUnit,
            "origBusinessUnit":   this.userData.businessUnit,
            "auditTypeCode":      this.domain.getCurrentAuditTypeCodeData().auditTypeCode,
        };
        this.amAuditTypeToCommonCritListGridData.push(newAuditTypeToCommonCrit);
        this.refreshMapSource();
        this.currentSelectedRecord = newAuditTypeToCommonCrit;
        this.changeSelectedRow();
        this.relationDataEdited = true;
        this.relationNewRecord = true;
        this.refreshDataGrid();
    }

    rowCancelChanges() {
        this.amAuditTypeToCommonCritListGridData = angular.copy(this.originalGridData);
        this.relationDataEdited = false;
        this.relationNewRecord = false;
        this.refreshMapSource();

        if (this.amAuditTypeToCommonCritListGridData.length) {
            this.currentSelectedRecord = this.amAuditTypeToCommonCritListGridData[0];
            this.changeSelectedRow();
        }
    }
    refreshDataGrid() {
        let dataGrid = getGridInstance(this.amAuditTypeToCommonCritListGridContainer);
        dataGrid.refresh();
    }
}

export default AmAuditTypeToCommonCritController;
