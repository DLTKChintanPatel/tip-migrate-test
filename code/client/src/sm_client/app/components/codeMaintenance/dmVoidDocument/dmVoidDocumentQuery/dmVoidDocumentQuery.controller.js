// LINT_TAG 35E55C75CCE7420D68EA88F7617C49ED328B1207BCEA1E3A2359BEC7094F2DB6
'use strict';
import $log from 'hlog';
import dmVoidDocumentController from '../dmVoidDocument.controller';
import { openNonconformanceFindForm } from '../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openDmTemplateFindForm } from '../../../common/dmTemplateFindForm/dmTemplateFindForm.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openDMCategoryFindForm } from '../../../common/dmCategoryFindForm/dmCategoryFindForm.controller';


class dmVoidDocumentQueryController extends dmVoidDocumentController {
    constructor(dmVoidDocumentQueryService, dataService, $state, dmvoiddocumentdomain, $stateParams, $q, $scope, $timeout) {
        super('dmVoidDocumentQuery', dataService, dmvoiddocumentdomain, dmVoidDocumentQueryService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmvoiddocumentdomain;
        this.dmVoidDocumentQueryService = dmVoidDocumentQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.voidDocumentDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.queryData = [];
        this.queryData.selectedStatus = ["WE","WA","WR"];
        this.allOpenStatusSelected = true;
        this.queryData.selectedType = [];
        this.allOpenTypeSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        this.toggleBtnType = this.vari[0].CLEAR;
        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("dmVoidDocumentQuery tip:logout");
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
                        angular.element('#dmVoidDocumentQueryWarningModal').modal('show');
                    }
                    else {
                        this.domain.VoidDocumentList = data.data.ncList;
                        this.domain.selectedVoidDocument = null;
                        this.navigateToListTab();
                    }
                });
        }else{
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            angular.element('#dmVoidDocumentQueryWarningModal').modal('show');
        }

    }

    navigateToListTab() {
        this.$state.go('dmvoiddocument.dmvoiddocument');
    }

    //Find Form Start
    // openNcNumber() {
    //     angular.element('#nonconformanceQuery').modal('show');
    //     openNonconformanceFindForm(this);
    // }
    
    
    // nonconformanceFindFormGridClickOK(rowData){
    //     angular.element('#nonconformanceQuery').modal('hide');
    //     this.queryData.ncnumber = rowData.ncnumber;
    // }

    // openLoginIdForm() {
    //     angular.element('#nonconformanceQuery').modal('show');
    //     openLoginIdFindForm(this);
    // }

    // loginIdFindFormGridClickOK(data) {
    //     angular.element('#nonconformanceQuery').modal('hide');
    //     if(this.loginIdFind == "assignedTo"){
    //         this.record.assignedTo = data[0].loginId;
    //     }
    //     else{
    //         this.record.toBeAudited = data[0].loginId;
    //     }
    // }
    lookupAssignedTo() {
        $log.info("lookupAssignedTo");
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        this.query.ncWhoResp = rows[0].loginId;
    }

    openDmTemplateForm() {
        angular.element('#nonconformanceQuery').modal('show');
        openDmTemplateFindForm(this);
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
    openDMCategoryFindForm() {
        //alert("Called");
        angular.element('#dmCategoryQuery').modal('show');
        openDMCategoryFindForm(this);
    }
    dmCategoryFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.loginIdQuery.departmentNumber = selectedRows[0].deptNumber;
        }
        angular.element('#dmCategoryQuery').modal('hide');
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

    selectAllOpenType(){
        if(!this.allOpenTypeSelected){
            //this.queryData.selectedType = ["WE","WA","WR","REL"];
            this.allOpenTypeSelected = true;
            this.toggleBtnType = this.vari[0].CLEAR;
        }else{
            this.queryData.selectedType = "";
            this.toggleBtnType = this.vari[0].ALL_TYPE;
            this.allOpenTypeSelected = false;
        }

    }
    clearQueryData() {
        this.queryData = [];
    }
}

export default dmVoidDocumentQueryController;