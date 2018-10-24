// LINT_TAG A79D6E36D0D592FA1AA532DBF7A025E38E8737668516AA7435722DFE72A6F161
'use strict';
import $log from 'hlog';
import ExportLicenseController from './../exportLicense.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance } from './../../../grid/grid.controller';

import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';

class ExportLicenseLoginIdRelController extends ExportLicenseController {
    constructor(exportLicenseLoginIdRelService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice) {
        super('exportLicenseLoginIdRel', dataService, exportlicensedomain, exportLicenseLoginIdRelService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicenseLoginIdRelService = exportLicenseLoginIdRelService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;

        let self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicenseLoginIdRel tip:logout");
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.elLoginContainer = "elLoginContainer";
        this.elLoginGridConfig = this.listGetGridConfig(this);
        this.elLoginGridCanEdit = !this.domain.viewOnly;
    }

    listGetGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.exportLicenseLoginIdRelService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.export = {
            "enabled": false
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        // gridConfig.height = 500;
        // gridConfig.pageSize = 10;
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results',
            'editing.allowUpdating': 'vm.gridcanedit',
            'editing.allowDeleting': 'vm.gridcanedit',
            'editing.allowAdding': 'vm.gridcanedit',
        };
        gridConfig.filterValue = ["recordType", "=", "L"];
        gridConfig.onEditingStart = (e) => {
            e.component.columnOption("loginid", "allowEditing", false);
        };
        gridConfig.onInitNewRow = (e) => {
            $log.info("onInitNewRow: ", e);
            e.component.columnOption("loginid", "allowEditing", true);
            e.component.columnOption("permission", "allowEditing", true);
            e.data = self.newData;

            self.newData = null;
        }
        return gridConfig;
    }

    clickDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.this.ynChoice = "delete";
        angular.element('#yesNoElLoginWarningModal').modal('show');
    }

    deleteSelectedRow() {
        let grid = getGridInstance(this.elLoginContainer);
        let selectedRows = grid.getSelectedRowsData();
        for (let i = 0; i < selectedRows.length; i++) {
            // find the correct row in the list
            let row = selectedRows[i];
            let idx = this.domain.detailList.findIndex((item) => {
                item.loginid == row.loginid;
            });
            this.domain.detailList.splice(idx, 1);
        }
    }

    insertRow() {
        let grid = getGridInstance(this.elLoginContainer);
        this.newData = {
            permission: 'T',
            recordType: 'L'
        }
        grid.addRow();
    }

    elLoginModalClickNo() {
        angular.element('#yesNoElLoginWarningModal').modal('hide');
        switch (this.ynChoice) {
            default:
                break;
        }
    }

    elLoginModalClickYes() {
        angular.element('#yesNoElLoginWarningModal').modal('hide');
        switch (this.ynChoice) {
            case "delete":
                this.deleteSelectedRow();
                break;
            default:
                break;
        }
    }

    selectLogins() {
        openLoginIdFindForm(this, true);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(selectedRows) {
        $log.info("loginIdFindFormGridClickOK: ", selectedRows);
        angular.element('#loginIdQuery').modal('hide');
        let grid = getGridInstance(this.elLoginContainer);
        // 
        for (let i = 0; i < selectedRows.length; i++) {
            let row = {};
            row.loginid = selectedRows[i].loginId;
            row.firstName = selectedRows[i].firstName;
            row.lastName = selectedRows[i].lastName;
            row.permission = 'T';
            row.recordType = 'L';
            this.newData = row;
            grid.addRow();
        }

    }

}

export default ExportLicenseLoginIdRelController;
