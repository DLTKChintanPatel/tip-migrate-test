'use strict';
import $log from 'hlog';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridGetRowIndexByKey } from '../../grid/grid.controller';
import Enums from '../enums'

var parentScope = {};
var ipcf;

class IpCreateFormController {
    constructor($stateParams, $state, $q, $scope, dataService) {
        this.name = 'ipCreateForm';
        this.dataService = dataService
        this.myScope = $scope;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.enums = new Enums();
        this.newrec = {};
        this.ipTypes = [];
        ipcf = this;
    }

    saveIPRecord() {
        parentScope.saveIPRecord();
        angular.element("#ipCreateModal").modal("hide");
    }

    doSetup(self) {
        self.newRec = parentScope.newRec;
        self.ipTypes = parentScope.domain.ipTypes;
        angular.element("#ipCreateModal").modal("show");
    }

}

export function openIpCreateForm(pageScope) {
    $log.info("openSFEQueryPopup");
    parentScope = pageScope;
    ipcf.doSetup(ipcf);
}

export default IpCreateFormController;
