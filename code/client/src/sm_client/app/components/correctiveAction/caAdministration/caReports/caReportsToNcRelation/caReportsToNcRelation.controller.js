// LINT_TAG FD0A6F14139E63EC0BDE1EB8CCDC3FFF4F54A1A12954803A84107703EED73525
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';

class CaReportsToNcRelationController extends caReportsController {
    constructor(CaReportsToNcRelationService, dataService, $state, careportsdomain, $stateParams, $q, $scope, $timeout) {
        super('caReportsToNcRelation', dataService, careportsdomain, CaReportsToNcRelationService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = careportsdomain;
        this.CaReportsToNcRelationService = CaReportsToNcRelationService;

        $scope.$on('tip:logout', () => {
            $log.info("CaReportsToNcRelationController tip:logout");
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

        this.record = {};
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');

        this.clearReport();
    }

    clearReport() {
        this.record = {
            "caNumber":     "",
            "caLocation":   "",
            "caPartNumber": "",
            "showSqlQuery": "F",
        };
    }

    triggerReport() {
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "CA";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (data && data[0] && data[0].locateCode) {
            this.record.caLocation = data[0].locateCode;
        }
    }

    openPartNumberFindForm() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(rowData) {
        angular.element('#partNumberQuery').modal('hide');
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.record.caPartNumber = rowData[0].partNumber;
        }
    }
}

export default CaReportsToNcRelationController;
