// LINT_TAG 35E55C75CCE7420D68EA88F7617C49ED328B1207BCEA1E3A2359BEC7094F2DB6
'use strict';
import $log from 'hlog';
import dmEscalationController from '../dmEscalation.controller';
import { openNonconformanceFindForm } from '../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';

class dmEscalationQueryController extends dmEscalationController {
    constructor(dmEscalationQueryService, dataService, $state, dmescalationdomain, $stateParams, $q, $scope, $timeout) {
        super('dmEscalationQuery', dataService, dmescalationdomain, dmEscalationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmescalationdomain;
        this.dmEscalationQueryService = dmEscalationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.queryData = [];
        this.queryData.selectedStatus = ["WE","WA","WR","REL"];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("dmEscalationQuery tip:logout");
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
                        angular.element('#dmEscalationQueryWarningModal').modal('show');
                    }
                    else {
                        this.domain.EscalationList = data.data.ncList;
                        this.domain.selectedEscalation = null;
                        this.navigateToListTab();
                    }
                });
        }else{
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            angular.element('#dmEscalationQueryWarningModal').modal('show');
        }

    }

    navigateToListTab() {
        this.$state.go('app.dmescalation.dmescalationlist');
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
    openDepartmentFindForm() {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK ( selectedRow ) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        if(selectedRow && selectedRow[0].deptNumber) {
            this.domain.currentBusinessUnitDetail.deptNum = selectedRow[0].deptNumber;
            this.domain.currentBusinessUnitDetail.deptNumDescription = selectedRow[0].deptName;
            this.currentBusinessUnitDataChanged();
        }
    }

    //Find Form End

    selectAllOpenStatus(){
        if(!this.allOpenStatusSelected){
            this.queryData.selectedStatus = ["WE","WA","WR","REL"];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        }else{
            this.queryData.selectedStatus = "";
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }

    }

    clearQueryData() {
        this.queryData = [];
    }
}

export default dmEscalationQueryController;