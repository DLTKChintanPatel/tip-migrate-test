// LINT_TAG 77FF6D0FCE8E80A6DFDEDA3E69022FCA53A72BA2CEE769B5650E1D3CD78460A9
'use strict';
import $log from 'hlog';
import gtEscalationController from '../gtEscalation.controller';
import { openNonconformanceFindForm } from '../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
// import { openDmTypeFindForm } from '../../../common/dmTypeFindForm/dmTypeFindForm.controller';
// import { openDmNumberFindForm } from '../../../common/dmNumberFindForm/dmNumberFindForm.controller';
// import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
// import { openDmNumbersFindForm } from '../../../common/dmNumbersFindForm/dmNumbersFindForm.controller';


class gtEscalationQueryController extends gtEscalationController {
    constructor(gtEscalationQueryService, dataService, $state, gtescalationdomain, $stateParams, $q, $scope, $timeout) {
        super('gtEscalationQuery', dataService, gtescalationdomain, gtEscalationQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = gtescalationdomain;
        this.gtEscalationQueryService = gtEscalationQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.queryData = [];
        this.queryData.dmStatusList = ["WE","WA","WR","REL"];
        this.allOpenStatusSelected = true;
       // this.toggleBtn = this.vari[0].CLEAR;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("gtEscalationQuery tip:logout");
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
        this.dataService.getDmVoidDocumentList(request)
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
        if (this.queryData.dmStatusList) {
            this.domain.queriedData = this.queryData;
            let params = {
               // dmTypeCode: this.queryData.dmTypeCode ? this.queryData.dmTypeCode : null,
                //dmsn: this.queryData.dmsn ? this.queryData.dmsn : 0,
                //nextEscDate: this.queryData.nextEscDate ? this.queryData.nextEscDate : null,
                //businessUnit: this.userData.businessUnit,
                //dmStatusList: this.queryData.dmStatusList,
                //dmTypeList:[]
                businessUnit: this.userData.businessUnit,
                
            }
            // this.dataService.getGtEscalationResultList(params)
            //     .then(data => {
            //         $log.info('GtEscalationResultList: ', data);
            //         if (data.data.message) {
            //             this.warningMessage = data.data.message;
            //             angular.element('#gtEscalationQueryWarningModal').modal('show');
            //         }
            //         else {
            //             this.domain.EscalationList = data.data.ncList;
            //             this.domain.selectedEscalation = null;
            //             this.navigateToListTab();
            //         }
            //     });

            this.dataService.getGtEscalationResultList(params)
            .then(data => {
                $log.info('GtEscalationResultList: ', data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#gtEscalationQueryWarningModal').modal('show');
                }
                else {
                    this.domain.EscalationList = data.data.gtMasterResponseList;
                    this.domain.selectedEscalation = null;
                    this.navigateToListTab();
                }
            });
        }else{
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            angular.element('#gtEscalationQueryWarningModal').modal('show');
        }

    }

    navigateToListTab() {
        this.$state.go('app.gtescalation.gtescalationlist');
    }

    //Find Form Start
    openNcNumber() {
        angular.element('#nonconformanceQuery').modal('show');
        openNonconformanceFindForm(this);
    }

    nonconformanceFindFormGridClickOK(rowData){
        angular.element('#nonconformanceQuery').modal('hide');
        this.queryData.dmsn = rowData.dmsn;
    }
    
    openDmTypeFindForm() {
        angular.element('#typeQuery').modal('show');
        openDmTypeFindForm(this);
    }

    dmTypeFindFormGridClickOK (selectedRow) {
        angular.element('#typeQuery').modal('hide');
        if(selectedRow && selectedRow[0].deptNumber) {
            this.domain.currentBusinessUnitDetail.deptNum = selectedRow[0].deptNumber;
            this.domain.currentBusinessUnitDetail.deptNumDescription = selectedRow[0].deptName;
            this.currentBusinessUnitDataChanged();
        }
    }
    openDmNumberFindForm() {
        angular.element('#dmNumberQuery').modal('show');
        openDmNumberFindForm(this);
    }

    dmNumberFindFormGridClickOK (selectedRow) {
        angular.element('#dmNumberQuery').modal('hide');
        if(selectedRow && selectedRow[0].deptNumber) {
            this.domain.currentBusinessUnitDetail.deptNum = selectedRow[0].deptNumber;
            this.domain.currentBusinessUnitDetail.deptNumDescription = selectedRow[0].deptName;
            this.currentBusinessUnitDataChanged();
        }
    }

    openDepartmentFindForm() {
        angular.element('#departmentQuery').modal('show');
        openDepartmentFindForm(this);
    }
    departmentFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.departmentNumber = selectedRows[0].deptNumber;
        }
        angular.element('#departmentQuery').modal('hide');
    }

    openDmNumbersFindForm() {
        angular.element('#dmNumbersQuery').modal('show');
        openDmNumbersFindForm(this);
    }
    departmentFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.departmentNumber = selectedRows[0].deptNumber;
        }
        angular.element('#departmentQuery').modal('hide');
    }
    
    //Find Form End

    selectAllOpenStatus(){
        if(!this.allOpenStatusSelected){
            this.queryData.dmStatusList = ["WE","WA","WR","REL"];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        }else{
            this.queryData.dmStatusList = "";
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }

    }

    clearQueryData() {
        this.queryData = [];
    }
}

export default gtEscalationQueryController;