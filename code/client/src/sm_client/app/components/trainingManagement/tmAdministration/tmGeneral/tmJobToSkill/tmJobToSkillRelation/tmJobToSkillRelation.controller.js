// LINT_TAG DC646813F4FD8CD13C803E174311DE85C01678684EA95F01E659B77124894FFF
'use strict';
import $log from 'hlog';
import TmJobToSkillController from '../tmJobToSkill.controller';
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from './../../../../../grid/grid.controller';
import {
    openSkillLevelFindForm
} from '../../../../../common/skillLevelFindForm/skillLevelFindForm.controller';

class TmJobToSkillRelationController extends TmJobToSkillController {
    constructor(tmJobToSkillRelationService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $location, $timeout, $compile, tmJobToSkillService, messageDialogBoxService) {
        super("tmJobToSkillRelation", tmJobToSkillService, dataService, $state, tmJobToSkillDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.tmJobToSkillRelationService = tmJobToSkillRelationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.tmJobToSkillService = tmJobToSkillService;
        this.timeout = $timeout;
        this.$compile = $compile;
        this.tmJobToSkillRelationGridContainer = this.enums.TM_JOB_TO_SKILL_RELATION_GRID_CONTAINER;
        this.tmJobToSkillRelationGenericName = this.enums.TM_JOB_TO_SKILL_RELATION_GRID_GENERIC_NAME;
        $scope.$on('TM_JOB_TO_SKILL_RECORD_CHANGED', () => {
            if (!this.objectIsEmpty(this.domain.currentSelectedRecord) && this.objectIsEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode])) {
                this.loadData();
            } else {
                this.loadGridData();
            }
        });
        if (!this.objectIsEmpty(this.domain.currentSelectedRecord) && this.objectIsEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode])) {
            this.loadData();
        } else {
            this.loadGridData();
        }
        this.oldData = {};
    }

    loadData() {
        let params = {
            "jobCode":      this.domain.currentSelectedRecord.jobCode,
            "businessUnit": this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":     this.domain.usingChildren
        };
        this.tmJobToSkillRelationService.getTmJobCodeToSkillRelationList(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode] = data.jobCodeToSkillRelationList ? data.jobCodeToSkillRelationList : [];
                this.loadGridData();
            }
        });
    }

    loadGridData() {
        this.editorPrepared = false;
        this.tmJobToSkillRelationListData = [];
        if (!this.objectIsEmpty(this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode])) {
            this.tmJobToSkillRelationListData = angular.copy(this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode]);
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.tmJobToSkillRelationListData.slice(),
            "paginate": false
        });
        let index = this.tmJobToSkillRelationListData.findIndex(row => row.skillLevel == this.domain.currentSelectedRelation.skillLevel);
        this.domain.currentSelectedRelation = index > -1 ? this.tmJobToSkillRelationListData[index] : this.tmJobToSkillRelationListData[0];
        this.domain.currentSelectedRelation = this.domain.currentSelectedRelation ? this.domain.currentSelectedRelation : {};
        this.tmJobToSkillRelationGridConfig = this.getTmJobToSkillRelGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.tmJobToSkillRelationGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRelation, false);
    }

    getTmJobToSkillRelGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.tmJobToSkillRelationService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": !self.domain.screenReadOnly,
        };
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.tmJobToSkillRelationGridContainer);

            if (this.tmJobToSkillRelationListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRelation;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.tmJobToSkillRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.tmJobToSkillRowData) {
                        this.domain.currentSelectedRelation = self.tmJobToSkillRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentTmJobToSkillRelationGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentTmJobToSkillRelationGridResults = items;
                            if (!self.firstLoad) {
                                self.changeSelectedRow();
                            } else {
                                self.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                let data = e.data;
                if (!this.domain.recordEdited) {
                    this.domain.currentSelectedRelation = data;
                    this.editorPrepared = false;
                }
                this.changeSelectedRow();
            }
        };

        gridConfig.onEditingStart = (row) => {
            this.recordUpdated = false;
            if (row.data.skillLevel != this.domain.currentSelectedRelation.skillLevel && this.domain.recordEdited) {
                row.cancel = true;
            } else if (row.data.businessUnit != this.userData.businessUnit) {
                row.cancel = true;
            } else {
                this.editorPrepared = true;
                this.domain.currentSelectedRelation = row.data;
                this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode].forEach(relation => {
                    if (relation.tmJobCodeToSkillsPk == this.domain.currentSelectedRelation.tmJobCodeToSkillsPk) {
                        this.oldData = angular.copy(relation);
                    }
                });
                this.changeSelectedRow();
                row.cancel = false;
            }
        };

        gridConfig.onKeyDown = (e) => {
            if (this.editorPrepared) {
                this.targetInput = e.event.target;
                this.domain.recordEdited = true;
            }
        };

        gridConfig.onRowUpdated = (e) => {
            this.recordUpdated = true;
        };

        let superCustomizeColumns = gridConfig.customizeColumns;
        gridConfig.customizeColumns = (columns, refreshColumnOnly) => {
            superCustomizeColumns(columns);
            if (refreshColumnOnly) {
                return;
            }
            $.each(columns, function (index, col) {
                if (col.dataField === 'skillLevel') {
                    col.cellTemplate = (container, options) => {
                        if (options.data.skillLevel) {
                            container.append(`${options.data.skillLevel} `);
                        } else {
                            container.append(`${""} `);
                        }
                        if (options.data.businessUnit == self.userData.businessUnit && self.domain.screenReadOnly == false) {
                            container.append(self.$compile(`<i class="fa fa-ellipsis-v pull-right cell-findform" ng-click="vm.openSkillLevelFindForm(${options.rowIndex})"></i>`)(self.scope));
                        }
                    };
                    col.editCellTemplate = (cellElement, options) => {
                        $('<div>')
                            .appendTo(cellElement)
                            .dxTextBox({
                                "value":     options.data.skillLevel,
                                "inputAttr": {
                                    'style': "text-transform: uppercase"
                                },
                                "onValueChanged": (e) => {
                                    options.setValue(e.value ? e.value.toUpperCase() : '');
                                }
                            });
                        if (options.data.businessUnit == self.userData.businessUnit && self.domain.screenReadOnly == false) {
                            $(cellElement).css("position", "relative");
                            let template = "";
                            template += `<i class="fa fa-ellipsis-v pull-right form-control-feedback" 
                            style="pointer-events: auto;cursor: pointer;margin-top: 5px; width: 20.57px; height: 25.74px; padding-right: 6px" ng-click="vm.openSkillLevelFindForm(${options.rowIndex})">`;
                            template += `</i>`;
                            cellElement.append(self.$compile(template)(self.scope));
                        }
                    };
                }
            });
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.tmJobToSkillRelationGridContainer, self.tmJobToSkillRelationGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.tmJobToSkillRelationGridContainer, self.tmJobToSkillRelationGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    canInsert() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited && !this.objectIsEmpty(this.domain.currentSelectedRecord) && !(this.userData.businessUnit != this.domain.currentSelectedRecord.businessUnit && this.userData.businessUnit == this.userData.masterBusinessUnit);
    }

    canDelete() {
        return !this.domain.screenReadOnly && !this.domain.recordEdited && this.domain.currentSelectedRelation && this.domain.currentSelectedRelation.businessUnit == this.userData.businessUnit;
    }

    canSaveOrCancel() {
        return this.domain.recordEdited;
    }

    openInsertMultiple() {
        angular.element("#skillLevelQuery").modal('show');
        openSkillLevelFindForm(this, 'TM', true);
    }

    skillLevelFindFormGridClickOK(data) {
        this.recordUpdated = true;
        angular.element("#skillLevelQuery").modal('hide');
        this.domain.currentSelectedRelation.skillLevel = data.skillLevel;
        this.domain.currentSelectedRelation.skillDesc = data.skillDesc;
        this.domain.currentSelectedRelation.origBusinessUnit = data.businessUnit;
        this.domain.recordEdited = true;
    }

    openSkillLevelFindForm(rowIndex) {
        if (!this.domain.recordEdited || this.domain.currentSelectedRelation == this.domain.currentTmJobToSkillRelationGridResults[rowIndex]) {
            angular.element("#skillLevelQuery").modal('show');
            openSkillLevelFindForm(this, 'TM', false);
            this.domain.currentSelectedRelation = this.domain.currentTmJobToSkillRelationGridResults[rowIndex];
            this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode].forEach(row => {
                if (row.tmJobCodeToSkillsPk == this.domain.currentSelectedRelation.tmJobCodeToSkillsPk) {
                    this.oldData = angular.copy(row);
                }
            });
            this.changeSelectedRow();
        }
    }

    skillLevelFindFormGridMutipleClickOK(skillLevelList) {
        angular.element("#skillLevelQuery").modal('hide');
        if (!this.isValidForMultipleInsert(skillLevelList)) {
            return;
        }
        skillLevelList = skillLevelList.map(row => {
            row.businessUnit = this.userData.businessUnit;
            return row;
        });
        let params = {
            "jobCodeToSkillRelationList": skillLevelList,
            "jobCode":                    this.domain.currentSelectedRecord.jobCode,
            "isNew":                      true,
            "businessUnit":               this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":                   this.domain.usingChildren
        };
        this.tmJobToSkillRelationService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.showWarningMessage(message);
            } else {
                if (data.duplicateEntry) {
                    this.showWarningMessage('A_DUPLICATE_SKILL_LEVEL_RECORD_EXIST');
                }
                if (data.jobCodeToSkillRelationList && data.jobCodeToSkillRelationList.length) {
                    this.domain.currentSelectedRelation = data.jobCodeToSkillRelationList[0];
                    data.jobCodeToSkillRelationList.forEach(relation => {
                        this.domain.currentTmJobToSkillRelationGridResults.push(relation);
                        this.tmJobToSkillRelationListData.push(relation);
                    });
                    this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode] = angular.copy(this.tmJobToSkillRelationListData);
                }
                this.mapSource = new DevExpress.data.DataSource({
                    "store":    this.tmJobToSkillRelationListData.slice(),
                    "paginate": false
                });
                this.clearDomainFlags();
                this.changeSelectedRow();
                getGridInstance(this.tmJobToSkillRelationGridContainer).refresh();
            }
        });
    }

    createNewTmJobToSkillRelation() {
        let newRecord = {
            "origBusinessUnit": this.userData.businessUnit,
            "businessUnit":     this.userData.businessUnit,
        };
        this.tmJobToSkillRelationListData.push(newRecord);
        this.domain.currentTmJobToSkillRelationGridResults.push(newRecord);
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.tmJobToSkillRelationListData.slice(),
            "paginate": false
        });
        this.domain.currentSelectedRelation = newRecord;
        this.changeSelectedRow();
        getGridInstance(this.tmJobToSkillRelationGridContainer).refresh();
        this.domain.recordEdited = true;
        this.domain.newRecord = true;
    }

    openDeleteConfirmModal() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_RECORD_CONFIRM'), this.enums.MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == this.enums.MESSAGE_DIALOG_BOX.YES) {
                this.deleteRelation();
            }
        });
    }

    deleteRelation() {
        let params = {
            "jobCodeToSkillRelationList": [ this.domain.currentSelectedRelation ],
            "jobCode":                    this.domain.currentSelectedRecord.jobCode,
            "isDeleting":                 true,
            "businessUnit":               this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
            "queryLbu":                   this.domain.usingChildren
        };
        let tmJobCodeToSkillsPk = this.domain.currentSelectedRelation.tmJobCodeToSkillsPk;
        this.tmJobToSkillRelationService.saveOrUpdateRecord(params).then(data => {
            if (data.message) {
                this.showWarningMessage(data.message);
            } else {
                this.domain.currentTmJobToSkillRelationGridResults = this.domain.currentTmJobToSkillRelationGridResults.filter(row => row.tmJobCodeToSkillsPk != tmJobCodeToSkillsPk);
                this.tmJobToSkillRelationListData = this.tmJobToSkillRelationListData.filter(row => row.tmJobCodeToSkillsPk != tmJobCodeToSkillsPk);
                this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode] = angular.copy(this.tmJobToSkillRelationListData);
                this.cancelChanges();
            }
        });
    }

    isFieldReadOnly() {
        return this.domain.screenReadOnly ||
            (
                (this.objectIsEmpty(this.domain.currentSelectedRelation) ||
                    this.domain.currentSelectedRelation.businessUnit != this.userData.businessUnit
                )
            );
    }

    cancelChanges() {
        this.timeout(() => {
            if (this.domain.newRecord) {
                this.domain.currentSelectedRelation = {};
            } else {
                this.domain.currentSelectedRelation = angular.copy(this.oldData);
            }
            this.editorPrepared = false;
            this.clearDomainFlags();
            this.loadGridData();
        }, 0);
    }

    validationCheck() {
        if (this.domain.currentSelectedRelation.skillLevel == "" || !this.domain.currentSelectedRelation.skillLevel) {
            this.showWarningMessage('PLEASE_ENTER_A_SKILL_LEVEL_BEFORE_CONTINUING');
            return true;
        }
        return false;
    }

    saveChanges() {
        let promise = new Promise((res) => {
            if (!this.recordUpdated) {
                this.timeout(() => {
                    this.domain.currentSelectedRelation.skillLevel = this.targetInput.value;
                    res();
                }, 10);
            } else {
                res();
            }
        });
        promise.then(() => {
            if (this.validationCheck()) {
                return;
            }
            this.domain.currentSelectedRelation.skillLevel = this.domain.currentSelectedRelation.skillLevel.toUpperCase();
            let params = {
                "jobCodeToSkillRelationList": [ this.domain.currentSelectedRelation ],
                "jobCode":                    this.domain.currentSelectedRecord.jobCode,
                "isDeleting":                 false,
                "isNew":                      this.domain.newRecord ? true : false,
                "businessUnit":               this.userData.businessUnit == this.userData.masterBusinessUnit ? this.domain.currentSelectedRecord.businessUnit : this.userData.businessUnit,
                "queryLbu":                   this.domain.usingChildren
            };

            this.tmJobToSkillRelationService.saveOrUpdateRecord(params).then(data => {
                if (data.message) {
                    let message = data.message;
                    this.showWarningMessage(message);
                } else {
                    if (data.duplicateEntry) {
                        this.showWarningMessage('A_DUPLICATE_SKILL_LEVEL_RECORD_EXIST');
                    } else if (data.jobCodeToSkillRelationList && data.jobCodeToSkillRelationList.length) {
                        this.domain.currentSelectedRelation = data.jobCodeToSkillRelationList[0];
                        this.domain.currentTmJobToSkillRelationGridResults.forEach((row, i) => {
                            if (row.skillLevel == this.domain.currentSelectedRelation.skillLevel) {
                                this.domain.currentTmJobToSkillRelationGridResults[i] = this.domain.currentSelectedRelation;
                            }
                        });
                        this.tmJobToSkillRelationListData.forEach((row, i) => {
                            if (row.skillLevel == this.domain.currentSelectedRelation.skillLevel) {
                                this.tmJobToSkillRelationListData[i] = this.domain.currentSelectedRelation;
                            }
                        });

                        if (params.isNew == true) {
                            this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode].push(angular.copy(data.jobCodeToSkillRelationList[0]));
                        } else {
                            this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode].forEach((row, i) => {
                                if (row.tmJobCodeToSkillsPk == this.domain.currentSelectedRelation.tmJobCodeToSkillsPk) {
                                    this.domain.originalRelationData[this.domain.currentSelectedRecord.jobCode][i] = angular.copy(data.jobCodeToSkillRelationList[0]);
                                }
                            });
                        }
                        this.mapSource = new DevExpress.data.DataSource({
                            "store":    this.tmJobToSkillRelationListData.slice(),
                            "paginate": false
                        });
                        this.clearDomainFlags();
                        this.changeSelectedRow();
                        getGridInstance(this.tmJobToSkillRelationGridContainer).refresh();
                    }
                }
            });
        });
    }

    isValidForMultipleInsert(relationList) {
        if (relationList.length == 0) {
            return false;
        }
        let exist = relationList.some(item => this.tmJobToSkillRelationListData.some(item2 => item2.skillLevel == item.skillLevel));
        if (exist) {
            let warningMessage = this.vari[0].A_DUPLICATE_SKILL_LEVEL_RECORD_EXIST;
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            return false;
        }
        return true;
    }
}

export default TmJobToSkillRelationController;
