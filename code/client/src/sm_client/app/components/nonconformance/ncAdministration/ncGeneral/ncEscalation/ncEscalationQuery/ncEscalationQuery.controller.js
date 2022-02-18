// LINT_TAG 263C7C175F2C1C4A26CC6F33906E232CF851C564AB306B7000A1599D865E1883
'use strict';
import $log from 'hlog';
import ncEscalationController from '../ncEscalation.controller';
import { openNonconformanceFindForm } from '../../../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';

class ncEscalationQueryController extends ncEscalationController {
    constructor(ncEscalationQueryService, dataService, $state, ncescalationdomain, $stateParams, $q, $scope, $timeout) {
        super('ncEscalationQuery', dataService, ncescalationdomain, ncEscalationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncescalationdomain;
        this.ncEscalationQueryService = ncEscalationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.queryData = [];
        this.queryData.selectedStatus = [ "NEW", "SPR", "WCA", "WPD", "WD", "WA", "WCL" ];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        var self = this;
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");
        $scope.$on('tip:logout', () => {
            $log.info("ncEscalationQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
        this.activate();
    }

    activate() {
        this.getNcTypeList();
    }

    getNcTypeList() {
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getNcTypeListForCodeMaintenance(request)
            .then(data => {
                $log.info('Received: ', data.data);
                if (data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.ncTypeList = data.data.ncTypeList;
                }
            });
    }

    NcTypeModified(ncType) {
        this.selectedNcType = this.ncTypeList.find(t => t.typeCode === ncType);
        this.queryData.typeDesc = this.selectedNcType.typeDesc;
    }

    queryNonconform() {
        if (this.queryData.selectedStatus) {
            if (this.queryData.ncnumber) {
                this.dataService.addMRUEntry('ncNumberMRU', this.queryData.ncnumber);
            }
            this.domain.queriedData = this.queryData;
            let params = {
                "ncType":              this.queryData.ncType ? this.queryData.ncType : null,
                "ncnumber":            this.queryData.ncnumber ? this.queryData.ncnumber : null,
                "nextEscDate":         this.queryData.nextEscDate ? this.queryData.nextEscDate : null,
                "businessUnit":        this.userData.businessUnit,
                "selectedNcStatus":    this.queryData.selectedStatus,
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.dataService.getNcListForEsca(params)
                .then(data => {
                    $log.info('NonconformList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#ncEscalationQueryWarningModal').modal('show');
                    } else {
                        this.domain.originalGridData = data.data.ncList;
                        this.domain.selectedEscalation = null;
                        this.navigateToListTab();
                    }
                });
        } else {
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            angular.element('#ncEscalationQueryWarningModal').modal('show');
        }
    }

    navigateToListTab() {
        this.$state.go('app.ncescalation.ncescalationlist');
    }

    //Find Form Start
    openNcNumber() {
        angular.element('#nonconformanceQuery').modal('show');
        openNonconformanceFindForm(this);
    }

    nonconformanceFindFormGridClickOK(rowData) {
        angular.element('#nonconformanceQuery').modal('hide');
        this.queryData.ncnumber = rowData.ncnumber;
    }

    //Find Form End

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.queryData.selectedStatus = [ "NEW", "SPR", "WCA", "WPD", "WD", "WA", "WCL" ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.queryData.selectedStatus = "";
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }

    clearQueryData() {
        this.queryData = [];
    }
}

export default ncEscalationQueryController;