// LINT_TAG DDF304A0E2C4514E8C3B9B66EFC37CFF1BC7FD159DEAD69FE85A4348048A157F
'use strict';
import $log from 'hlog';
import ExportLicenseController from '../exportLicense.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';

import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller'

class ExportLicensePartNumberRelController extends ExportLicenseController {
    constructor(exportLicensePartNumberRelService, dataService, $state, exportlicensedomain, $stateParams, $q, $scope, $location, $timeout, exportlicenseservice) {
        super('exportLicensePartNumberRel', dataService, exportlicensedomain, exportLicensePartNumberRelService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.redirectToState = $stateParams.redirectToState;
        $log.info("redirectToState: ", this.redirectToState);
        this.exportLicensePartNumberRelService = exportLicensePartNumberRelService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.exportLicenseService = exportlicenseservice;
        this.domain = exportlicensedomain;

        let self = this;
        $scope.$on('LANGUAGE_READY', function (event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("exportLicensePartNumberRel tip:logout");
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

        this.elPartContainer = "elPartContainer";
        this.elPartGridConfig = this.listGetPartGridConfig(this);
        this.elPartGridCanEdit = false;
    }

    listGetPartGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.exportLicensePartNumberRelService.getListGridColumns(this.vari[0]);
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
            'dataSource': 'vm.results'
        };
        gridConfig.filterValue = ["recordType", "=", "P"];
        return gridConfig;
    }

    clickDelete() {
        this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.this.ynChoice = "delete";
        angular.element('#yesNoElPartWarningModal').modal('show');
    }

    deleteSelectedRow() {
        let grid = getGridInstance(this.elPartContainer);
        let selectedRows = grid.getSelectedRowsData();
        for (let i = 0; i < selectedRows.length; i++) {
            // find the correct row in the list
            let row = selectedRows[i];
            let idx = this.domain.detailList.findIndex((item) => {
                item.loginid == row.loginid;
            });
            this.domain.detailList.splice(idx, 1);
        }
        grid.refresh();
    }

    selectPart() {
        this.openPartNumber(false);
    }

    selectParts() {
        this.openPartNumber(true);
    }

    openPartNumber(multi) {
        angular.element("#partNumberQuery").modal("show");
        openPartNumberFindForm(this, multi);
    }

    partNumberFindFormGridClickOK(rows) {
        angular.element("#partNumberQuery").modal("hide");
        for (let i = 0; i < rows.length; i++) {
            //TODO
        }
    }
}

export default ExportLicensePartNumberRelController;
