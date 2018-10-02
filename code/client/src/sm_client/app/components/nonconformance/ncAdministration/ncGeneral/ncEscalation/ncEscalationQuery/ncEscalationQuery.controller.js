// LINT_TAG 3E17021CEC2518F3AABBD25D4876667375694D81D9D5D53B71BE382282C20C3C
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

        var self = this;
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
            this.domain.queriedData = this.queryData;
            let params = {
                ncType: this.queryData.ncType ? this.queryData.ncType : null,
                ncnumber: this.queryData.ncnumber ? this.queryData.ncnumber : null,
                nextEscDate: this.queryData.nextEscDate ? this.queryData.nextEscDate : null,
                businessUnit: this.userData.businessUnit,
                selectedNcStatus: this.queryData.selectedStatus
            }
            this.dataService.getNcListForEsca(params)
                .then(data => {
                    $log.info('NonconformList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#ncEscalationQueryWarningModal').modal('show');
                    }
                    else {
                        this.domain.EscalationList = data.data.ncList;
                        this.domain.selectedEscalation = null;
                        this.navigateToListTab();
                    }
                });
        }else{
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

    nonconformanceFindFormGridClickOK(rowData){
        angular.element('#nonconformanceQuery').modal('hide');
        this.queryData.ncnumber = rowData.ncnumber;
    }


    //Find Form End

    clearQueryData() {
        this.queryData = [];
    }
}

export default ncEscalationQueryController;