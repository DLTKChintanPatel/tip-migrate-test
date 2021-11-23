// LINT_TAG C7BC64F51E06138576AACA7D4C8854941AC745F0A14C3625A243C3941455C05F
'use strict';
import $log from 'hlog';
import ViewDpmResultsController from '../viewDpmResults.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openPartGroupFindForm } from '../../../../common/partGroupFindForm/partGroupFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';

class ViewDpmResultsQueryController extends ViewDpmResultsController {
    constructor(viewDpmResultsQueryService, dataService, $state, viewdpmresultsdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('viewDpmResultsQuery', dataService, viewdpmresultsdomain, viewDpmResultsQueryService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = viewdpmresultsdomain;
        this.viewDpmResultsQueryService = viewDpmResultsQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("viewDpmResultsQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        if (!this.$state.previousState.name.includes('viewdpmresults')) {
            this.initializeVariables();
        }

        this.domain.setCurrentGridResults(this.domain.viewDpmResultsGridData);
    }

    initializeVariables() {
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.partGrp = "";
        this.domain.queryObject.operationCode = "";
        this.domain.queryObject.opportunities = null;
        this.domain.queryObject.defects = null;
        this.domain.queryObject.onePointDpm = null;
        this.domain.queryObject.threePointDpm = null;
        this.domain.queryObject.dateCalculatedFrom = null;
        this.domain.queryObject.dateCalculatedTo = null;
        this.domain.queryObject.appliesToAll = false;
        this.domain.queryObject.appliesToIp = false;
        this.domain.queryObject.appliesToSn = true;
    }

    performQuery() {
        if (this.domain.queryObject.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        }
        let params = {
            "businessUnit":       this.userData.businessUnit,
            "partNumber":         this.domain.queryObject.partNumber,
            "partGrp":            this.domain.queryObject.partGrp,
            "operationCode":      this.domain.queryObject.operationCode,
            "opportunities":      this.domain.queryObject.opportunities,
            "defects":            this.domain.queryObject.defects,
            "onePointDpm":        this.domain.queryObject.onePointDpm,
            "threePointDpm":      this.domain.queryObject.threePointDpm,
            "appliesToAll":       this.domain.queryObject.appliesToAll == true ? "T" : "F",
            "appliesToIp":        this.domain.queryObject.appliesToIp == true ? "T" : "F",
            "appliesToSn":        this.domain.queryObject.appliesToSn == true ? "T" : "F",
            "dateCalculatedFrom": this.domain.queryObject.dateCalculatedFrom ? this.dateToFrmtDate(this.domain.queryObject.dateCalculatedFrom) : this.domain.queryObject.dateCalculatedFrom,
            "dateCalculatedTo":   this.domain.queryObject.dateCalculatedTo ? this.dateToFrmtDate(this.domain.queryObject.dateCalculatedTo) : this.domain.queryObject.dateCalculatedTo,
        };
        this.viewDpmResultsQueryService.getViewDpmResultsQueryResult(params).then(data =>{
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.warningMessage = data.message;
                angular.element("#warningMessViewDpmResultsQueryModal").modal("show");
            } else {
                this.domain.clear();
                this.domain.viewDpmResultsGridData = data.viewDpmResultsList || [];
                this.$state.go( 'app.viewdpmresults.viewdpmresultslist' );
            }
        });
    }

    clearScreen() {
        this.initializeVariables();
    }

    openPartNumberFindFormModal() {
        openPartNumberFindForm(this, true);
    }

    partNumberFindFormGridClickOK(selectedRows) {
        angular.element("#partNumberQuery").modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.partNumber = selectedRows[0].partNumber;
        }
    }

    openPartGroupFindFormModal() {
        angular.element("#partGroupQuery").modal("show");
        openPartGroupFindForm(this);
    }

    partGroupFindFormGridClickOK(selectedRows) {
        angular.element("#partGroupQuery").modal("hide");
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.partGrp = selectedRows[0].partGroup;
        }
    }

    openOperationFindFormModal() {
        openOperationFindForm(this, { "appliesTo": [] }, false);
    }

    selectOperationFind(selectedRows) {
        if (selectedRows && selectedRows.length > 0) {
            this.domain.queryObject.operationCode = selectedRows[0].operationCode;
        }
    }
}

export default ViewDpmResultsQueryController;
