// LINT_TAG 2A28FFB29770069E28BF595545AC00F6CC4A6E30AF79359EC9BA108998BD48E2
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridSaveEditData, getKeyByRowIndex, gridDeleteRow } from '../grid/grid.controller';
import { openPersonApprovalGroupModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';
import { openSkillPersonnelFindForm }   from '../common/skillPersonnelFindForm/skillPersonnelFindForm.controller';
import controller from '../../app.controller';
import lodash from 'lodash';
import moment from 'moment';

class SfeDashboardController extends ComponentController {
    constructor(dataService, SfeDashboardService, SfeDashboardDomain, $state, $stateParams, $q, $scope, $localStorage, $sessionStorage, $timeout, $element, $compile, messageDialogBoxService) {
        super('sfedashboard', dataService, $state, $q, $scope);
        $log.info("SfeDashboardController");
        this.sfedashboardService = SfeDashboardService;
        this.domain = SfeDashboardDomain;
        this.$localStorage = $localStorage;
        this.dataService = dataService;
        this.$compile = $compile;
        this.scope = $scope;
        this.findFormLoaded = {};
        this.vari = this.dataService.returnLanguage();
        //super.activate();
        $("#dashboard").addClass("active");
        this.findFormLoaded = {};
        this.userData = this.dataService.getUser().getUserData();
        this.domain.allowDashboardConfig = (this.userData.consolidatedSecurityGroup.allowDashboardConfig == "T");
        $log.info("LoggedIn UserId", this.userData.loginId);
        this.setLanguage();
        this.messageDialogBoxService = messageDialogBoxService;
        this.isModified = false;
        this.isGridDataModified = false;
        this.activate();

        let self = this;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.timeout = $timeout;

        this.recentActivityGridContainter = 'sfeRecentActivityGridContainer';
        this.recentActivityGridGenericName = 'sfeRecentActivityGrid';
        this.recentActivityGridCanEdit = false;
        this.recentActivityGridCanDelete = true;


        this.sfeDashboardGridContainer = 'sfeDashboardGridContainer';
        this.sfeDashboardGridGenericName = 'sfeDashboardGrid';
        this.sfeDashboardGridCanEdit = false;
        this.sfeDashboardGridCanDelete = true;

        this.ncActivityGridContainter = 'sfeNcActivityGridContainer';
        this.ncActivityGridGenericName = 'sfeNcActivityGridGenericName';
        this.ncActivityGridCanEdit = true;
        this.ncActivityGridCanDelete = false;

        this.operatorSkillsGridContainter = 'sfeOperatorSkillsGridContainer';
        this.operatorSkillsGridGenericName = 'sfeOperatorSkillsGridGenericName';
        this.operatorSkillsGridCanEdit = true;
        this.operatorSkillsGridCanDelete = false;

        this.workAssignmentsGridContainer= 'workAssignmentsGridContainer';
        this.workAssignmentsGridGenericName = 'workAssignmentsGridGenericName'
        this.workAssignmentsGridCanEdit = true;
        this.workAssignmentsGridCanDelete = false;


        this.currentSelectedActionCountGridRow = null;
        this.reqLoginId = this.userData.loginId;
        this.viewSupervised = false;
        this.approvalGroupAssginedGridData = [];
        this.totalDashboardAssingedRecord = [];
        $scope.IsVisible = false;

        $scope.$on('LANGUAGE_READY', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
            self.getWorkAssignmentsGridConfig = self.getWorkAssignmentsGridConfig(self);
            self.getOperatorStatusGridConfig = self.getOperatorStatusGridConfig(self);
            self.getRecentActivityGridConfig = self.getRecentActivityGridConfig(self);
            self.getNcActivityGridConfig = self.getNcActivityGridConfig(self);
            self.getOperatorSkillsGridConfig = self.getOperatorSkillsGridConfig(self);
        });

        if (self.vari) {
            self.getWorkAssignmentsGridConfig = self.getWorkAssignmentsGridConfig(self);
            self.getOperatorStatusGridConfig = self.getOperatorStatusGridConfig(self);
            self.getRecentActivityGridConfig = self.getRecentActivityGridConfig(self);
            self.getNcActivityGridConfig = self.getNcActivityGridConfig(self);
            self.getOperatorSkillsGridConfig = self.getOperatorSkillsGridConfig(self);

        }

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("dashboard tip:logout", event);
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        Globalize.addCultureInfo("en", {
            "messages": {
                "dxList-selectAll":              "Select all",
                "dxDataGrid-headerFilterOK":     "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText":         "No data"
            }
        });
        this.loadWorkAssignments();
        this.loadOperatorStatusGrid();

    }

    Activate() {
        this.operatorData = this.domain.operatorData;
    }

    onWorkOrderClick(data) {
        // if(this.mdSetup.alwEditWorkOrder == 'T'){
        // pwadmin param is not needed, screen should decide if needed based on access params
        this.$state.go('app.workinstruction.workinstructionquery', { "data": data } );
        // }
    }

    getOperatorStatusGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfedashboardService.getOperatorStatusGridColumns(this.vari[0], self, this.scope, self.$compile );
        gridConfig.editing = {
            "mode": 'cell'
        };
        gridConfig.rowDragging = {
            "allowReordering": true
            // "onReorder":       function(e) {
            //     self.reorderTrendGrid(e.toIndex, e.fromIndex, self);
            // }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };

        gridConfig.height = 200;

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
        };

        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.operator != null)) {
                self.disableDeleteButton = true;
                e.component.columnOption("operator", "allowEditing", true);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("operator", "allowEditing", false);
            }
           // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };


        gridConfig.stateStoring = initGridStateStoring(self, self.sfeDashboardGridContainer, self.sfeDashboardGridGenericName);
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.sfeDashboardGridContainer, self.sfeDashboardGridGenericName, self.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    getRecentActivityGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfedashboardService.getOperatorRecentActivityGridColumns(this.vari[0], self, this.scope, self.$compile);

        gridConfig.rowDragging = {
            "allowReordering": true,
            "onReorder":       function(e) {
                self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.height = 200;
        gridConfig.stateStoring = initGridStateStoring(self, self.recentActivityGridContainter, self.recentActivityGridGenericName);
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.recentActivityGridContainter, self.recentActivityGridGenericName, self.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    getNcActivityGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfedashboardService.getOperatorNcActivityGridColumns(this.vari[0], self, this.scope, self.$compile);

        gridConfig.rowDragging = {
            "allowReordering": true,
            // "onReorder":       function(e) {
            //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
            // }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.height = 200;
        gridConfig.stateStoring = initGridStateStoring(self, self.ncActivityGridContainter, self.ncActivityGridGenericName);
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.ncActivityGridContainter, self.ncActivityGridGenericName, self.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    getOperatorSkillsGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfedashboardService.getOperatorSkillsGridColumns(this.vari[0], self, this.scope, self.$compile);

        gridConfig.rowDragging = {
            "allowReordering": true,
            // "onReorder":       function(e) {
            //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
            // }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.height = 200;
        gridConfig.stateStoring = initGridStateStoring(self, self.operatorSkillsGridContainter, self.operatorSkillsGridGenericName);
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.operatorSkillsGridContainter, self.operatorSkillsGridGenericName, self.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    getWorkAssignmentsGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfedashboardService.getWorkAssignmentsGridColumns(this.vari[0], self, this.scope, self.$compile);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.selection = { "mode": 'single' };
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };

        gridConfig.rowDragging = {
            "allowReordering": true,
            // "onReorder":       function(e) {
            //     self.reorderRecentActivityGrid(e.toIndex, e.fromIndex, self);
            // }
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": this.gridCanEdit,
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.onCellClick = (e) => {
            if ((e.data && e.data.operator != null)) {
                self.disableDeleteButton = true;
                e.component.columnOption("operator", "allowEditing", true);
            } else {
                self.disableDeleteButton = false;
                e.component.columnOption("operator", "allowEditing", false);
            }
           // self.selectedRelationCopy = angular.copy(self.selectedRelation);
        };
        gridConfig.height = 200;
        gridConfig.stateStoring = initGridStateStoring(self, self.workAssignmentsGridContainer, self.workAssignmentsGridGenericName);
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.workAssignmentsGridContainer, self.workAssignmentsGridGenericName, self.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    reorderRecentActivityGrid(toIndex, fromIndex, self) {
        let params = {
            "loginId":   this.userData.loginId,
            "toIndex":   toIndex + 1,
            "fromIndex": fromIndex + 1
        };
        self.sfedashboardService.reorderDashboardRecentActivityRows(params).then(data => {
            if (data.message) {
                self.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeRecentActivityDataList && data.sfeRecentActivityDataList.length > 0) {
                self.recentActivityGridData = data.sfeRecentActivityDataList;
            }
        });
    }

    showLast8Hours() {
        var self = this;
        let params = {
            "loginid": this.userData.loginId,
            "businessUnit" : this.userData.businessUnit,
            "interval" : "8H"
        };
        this.sfedashboardService.getOperatorStatus(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeOperatorDataList) {
                self.operatorGridData = data.sfeOperatorDataList;
            }
        });
    }
    showLast24Hours() {
        var self = this;
        let params = {
            "loginid": this.userData.loginId,
            "businessUnit" : this.userData.businessUnit,
            "interval" : "24H"
        };
        this.sfedashboardService.getOperatorStatus(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeOperatorDataList) {
                self.operatorGridData = data.sfeOperatorDataList;
            }
        });
    }


    showLastThreeMonths() {
        var self = this;
        let params = {
            "loginid": this.userData.loginId,
            "businessUnit" : this.userData.businessUnit,
            "interval" : "3M"
        };
        this.sfedashboardService.getOperatorStatus(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeOperatorDataList) {
                self.operatorGridData = data.sfeOperatorDataList;
            }
        });
     }

     showLastSevenDays() {
        var self = this;
        let params = {
            "loginid": this.userData.loginId,
            "businessUnit" : this.userData.businessUnit,
            "interval" : "7D"
        };
        this.sfedashboardService.getOperatorStatus(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeOperatorDataList) {
                self.operatorGridData = data.sfeOperatorDataList;
            }
        });

     }


    loadOperatorStatusGrid() {
        var self = this;
        let params = {
            "loginid":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "interval" : "3M"
        };
        self.operatorClicked = true;
        this.sfedashboardService.getOperatorStatus(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeOperatorDataList) {
                self.operatorGridData = data.sfeOperatorDataList;
            }
        });
    }
    loadWorkAssignments() {
        var self = this;
        this.scope.IsVisible = true;
        let params = {
            "loginid":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
            "interval" : "3M"
        };
        this.sfedashboardService.getWorkAssignments(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeWorkAssignmentsDataList) {
              //  this.operatorData.operatorPk = data.sfeWorkAssignmentsDataList.setWorkOrderOperationStepsPk;
                self.workAssignmentsGridData = data.sfeWorkAssignmentsDataList;
            }
        });
    }

    skillPersonnelFindFormGridClickOK(selectedRowData) {
        angular.element("#skillPersonnelQuery").modal("hide");
        let datagrid = getGridInstance(this.workAssignmentsGridContainer);
        let key = datagrid.getKeyByRowIndex(this.rowIndex);
        if (selectedRowData) {
            let index = this.workAssignmentsGridData.findIndex(row => key);
            if (index > -1) {
                this.workAssignmentsGridData[this.rowIndex].operator = selectedRowData.loginId;
                this.dataChanged();
            }
        }

        // if (selectedRowData && selectedRowData.loginId) {
        //         this.gridDataKey.loginId = selectedRowData.loginId;
        //         this.gridDataKey.skillsRequired = selectedRowData.skillsLevel;
        //         this.gridDataKey.businessUnit = selectedRowData.businessUnit;
        //         this.dataChanged();
        //     } else {
        //         this.warningMessage = this.vari[0].DUPLICATE_SKILL_LEVEL_EXIST;
        //         this.warningMessage = this.warningMessage.replace("%1%", selectedRowData.operator);
        //         angular.element("#tmSkillRelationWarningModal").modal("show");
        //     }
    }


    dataChanged () {

        this.isGridDataModified = true;

    }

    saveDataToDb() {
        if (this.validateSavingData()) {
            getGridInstance(this.workAssignmentsGridContainer).saveEditData().then(data => {
                let params = {
                    "personnelToSkillRelList": this.tmSkillRelationListGridData,
                    "businessUnit":            this.userData.businessUnit,
                    "pisn":                    this.domain.selectedListRow.pisn
                };
                this.tmSkillRelationListService.saveUpdateDeletePersonnelToSkillRel(params).then(data =>{
                    if (data.message) {
                        if (data.message.includes("Skill Level:")) {
                            this.warningMessage = this.vari[0].PREREQ_SKILL_REQUIRED_OR_EXPIRED;
                            this.warningMessage = this.warningMessage + "\n" + data.message;
                        } else {
                            this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        }
                        angular.element("#tmSkillRelationWarningModal").modal("show");
                    } else {
                        this.loadListData(this.selectedRelationIndex, this.newRecIndex);
                    }
                });
            });
        }
    }

    cancelChange() {
        this.loadListData();
    }

    loadOperatorGrid(rowIndex,operator) {
        var self = this;
        this.scope.IsVisible = true;
        let datagrid = getGridInstance(this.sfeDashboardGridContainer);
        let key = datagrid.getKeyByRowIndex(rowIndex);
        if (key) {
            datagrid.byKey(key).then(data => {
                setTimeout(() => { // Timeout will push the execution until find form is loaded in DOM
                    let params = {
                        "loginid": data[operator],
                        "businessUnit": this.userData.businessUnit
                    };
                    //Load operator related grids one by one
                    let promise1 = this.getOperatorRecentActivity(params);
                    let promise2 = this.getOperatorNcActivity(params);
                    let promise3 = this.getOperatorSkills(params);

                    Promise.all([promise1, promise2, promise3]).then(data => {
                        $log.info('Operator Dashboard Grid: ', data);
                    });
                }, 0);
            });
        }
    }

    getOperatorRecentActivity(params) {
        var self = this;
        this.scope.IsVisible = true;
        this.sfedashboardService.getOperatorRecentActivity(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeRecentActivityDataList) {
                self.recentActivityGridData = data.sfeRecentActivityDataList;
            }
        });
    }
    getOperatorNcActivity(params) {
        var self = this;
        this.scope.IsVisible = true;
        this.sfedashboardService.getOperatorNcActivity(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeNcActivityDataList) {
                self.operatorNCGridData = data.sfeNcActivityDataList;
            }
            })
    }
    getOperatorSkills(params) {
        var self = this;
        this.scope.IsVisible = true;
        this.sfedashboardService.getOperatorSkills(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.sfeSkillsDataList) {
                self.operatorSkillsGridData = data.sfeSkillsDataList;
            }
        });
    }

    drilldownOperator() {
        this.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(this.domain.getOperatorRecord().operator, this.vari[0].ASSIGNED_TO, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO);
        }, 0);
    }

    validateLoginId(field) {
        if (this.domain.currentSelectedRecord[field]) {
            let params = {
                "loginId": this.domain.currentSelectedRecord[field],
            };
            this.dataService.validateAssignToData(params, true).then(result => {
                if (result.data.message) {
                    let warningMessage = this.getVariMessage(result.data.message);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    this.domain.currentSelectedRecord[field] = angular.copy(this.domain.currentSelectedRecordOriginalData[field]);
                }
            });
        }
    }

    openSkillPersonnelFindFormModal(rowIndex) {
       this.findFormLoaded.skillPersonnelFindForm = true;
       this.rowIndex = rowIndex;
       this.skillsRequired = this.workAssignmentsGridData[rowIndex].skillsRequired;
       this.businessUnit = this.userData.businessUnit;
       this.timeout(() => {
            openSkillPersonnelFindForm(this, this.skillsRequired,this.businessUnit);
       }, 0);
    }

    loginIdFindFormGridClickOK(rows) {
         this.isModified = true;
         angular.element('#loginIdQuery').modal('hide');
         let datagrid = getGridInstance(this.workAssignmentsGridContainer);
        let key = datagrid.getKeyByRowIndex(this.loginIdFindFormClickIndex);
        if (rows && rows[0]) {
            let index = this.workAssignmentsGridData.findIndex(row => key);
            if (index > -1) {
                this.workAssignmentsGridData[this.loginIdFindFormClickIndex].operator = rows[index].loginId;
            }
        }
        this.$state.go('app.sfedashboard');
        return;
    }

    navBackToSfeDashboard() {
        this.$state.go('app.sfedashboard');
    }
    saveSfeOperator(selectedRow) {
        let deferred = this.$q.defer();
        let errorMsg = "";
        let failedRowData = null;
        let self = this;
        let operatorRecord = {
            "operator":        selectedRow.operator,
            "operatorCode":    selectedRow.operatorCode,
            "workOrder":       selectedRow.workOrder,
            "partNumber":      selectedRow.partNumber,
            "stepOrder":       selectedRow.stepOrder ? selectedRow.stepOrder : 0,
            "stepOrderSub":    selectedRow.stepOrderSub ? selectedRow.stepOrderSub : 0,
            "businessUnit":    this.userData.businessUnit,
            "whoModifiedStep": this.userData.loginId
        };

        let request = {
            "operatorPk" :       this.workAssignmentsGridData.setWorkOrderOperationStepsPk,
            "loginId":            this.userData.loginId,
            "businessUnit":       this.userData.businessUnit,
            "operatorData":  this.workAssignmentsGridData
            };
        this.sfedashboardService.saveSfeOperator(operatorRecord).then(data => {
        if (data.message) {
            this.showMessageBox(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            deferred.resolve(false);
        } else {
            this.isModified = false;
            this.workAssignmentsGridData = data.sfeOperatorList ? data.sfeOperatorList : [];
            deferred.resolve(true);        }
        });
        return deferred.promise;
    }

    saveAndNavBack() {
        let dataGrid = getGridInstance(this.workAssignmentsGridContainer);
        let selectedRows = dataGrid.getSelectedRowsData();
        dataGrid.saveEditData().then(() => {
            this.saveSfeOperator(selectedRows).then((data) => {
                if (data) {
                    this.navBackToSfeDashboard();
                }
            });
        });
    }

    cancelAndNavBack() {
        this.isModified = false;
        this.navBackToSfeDashboard();
    }

    setLanguage() {
        this.vari = this.dataService.returnLanguage();
    }
}

export default SfeDashboardController;
