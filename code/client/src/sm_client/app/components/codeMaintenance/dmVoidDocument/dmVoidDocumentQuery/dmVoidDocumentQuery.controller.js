// LINT_TAG EEC00752044E3C30615E906DE8568AF30F7ADB5FCFF8BF9B2AF6E1A792C4F6AC
'use strict';
import $log from 'hlog';
import dmVoidDocumentController from '../dmVoidDocument.controller';
import { openNonconformanceFindForm } from '../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openDmTemplateFindForm } from '../../../common/dmTemplateFindForm/dmTemplateFindForm.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openDMCategoryFindForm } from '../../../common/dmCategoryFindForm/dmCategoryFindForm.controller';
import { openDmNumberFindForm } from '../../../common/dmNumberFindForm/dmNumberFindForm.controller.js';

class dmVoidDocumentQueryController extends dmVoidDocumentController {
    constructor(dmVoidDocumentQueryService, dataService, $state, dmvoiddocumentdomain, $stateParams, $q, $scope, $timeout) {
        super('dmVoidDocumentQuery', dataService, dmvoiddocumentdomain, dmVoidDocumentQueryService, $state, $stateParams, $q, $scope, $timeout);
        //this.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = dmvoiddocumentdomain;
        this.dmVoidDocumentQueryService = dmVoidDocumentQueryService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.domain.voidDocumentDataEdited = false;
        this.domain.disabledNavigationBar = false;
        this.queryData = [];
        this.queryData.selectedStatus = ["WE", "WA", "WR"];
        this.queryData.selectedType = ["710RESTRICTED","710UNRESTRICTED","CERTIFICATION","DMTYPE","TITLE","TEST","DOCUMENT","PRAP"];
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        this.toggleBtn2 = this.vari[0].CLEAR;
        this.from = '';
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
        if (this.queryData.dmStatusList) {
            this.domain.queriedData = this.queryData;
            let params = {
                dmsn: this.queryData.dmsn ? this.queryData.dmsn : null,
                docTitle: this.queryData.docTitle ? this.queryData.docTitle : null,
                dmReferenceDoc: this.queryData.dmReferenceDoc ? this.queryData.dmReferenceDoc : null,
                dmCategory: this.queryData.dmCategory ? this.queryData.dmCategory : null,
                deptNumber: this.queryData.deptNumber ? this.queryData.deptNumber : null,
                docAuthor: this.queryData.docAuthor ? this.queryData.docAuthor : null,
                owner: this.queryData.owner ? this.queryData.owner : null,
                whoResp: this.queryData.whoResp ? this.queryData.whoResp : null,
                documentIdentifier: this.queryData.documentIdentifier ? this.queryData.documentIdentifier : null,
                businessUnit: this.userData.businessUnit,
                dmStatusList: this.queryData.dmStatusList ? this.queryData.dmStatusList : null,
                dmTypeList: this.queryData.dmTypeList ? this.queryData.dmTypeList : []
            }
            this.dataService.getDmVoidDocumentList(params)
                .then(data => {
                    $log.info('getDmVoidDocumentList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#dmVoidDocumentQueryWarningModal').modal('show');
                    }
                    else {
                        this.domain.VoidDocumentList = data.data.dmDocumentList;
                        this.domain.selectedVoidDocument = null;
                        this.navigateToListTab();
                    }
                });
        } else {
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            angular.element('#dmVoidDocumentQueryWarningModal').modal('show');
        }

    }

    navigateToListTab() {
        this.$state.go('app.dmvoiddocument.dmvoiddocumentlist');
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
    lookupAssignedTo(from) {
        $log.info("lookupAssignedTo");
        this.from = from;
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.from === 'whoResp') {
            this.queryData.whoResp = rows[0].loginId;
        } else if (this.from === 'docAuthor') {
            this.queryData.docAuthor = rows[0].loginId;
        } else if (this.from === 'owner') {
            this.queryData.owner = rows[0].loginId;
        }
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
            this.queryData.deptNumber = selectedRows[0].deptNumber;
        }
        angular.element('#departmentQuery').modal('hide');
    }
    openDMCategoryFindForm() {
        angular.element('#dmCategoryQuery').modal('show');
        openDMCategoryFindForm(this);
    }
    dmCategoryFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.queryData.dmCategory = selectedRows[0].dmCategory;
        }
        angular.element('#dmCategoryQuery').modal('hide');
    }

    //Find Form End

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.queryData.selectedStatus = ["WE", "WA", "WR"];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.queryData.selectedStatus = "";
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }

    }

    selectAllOpenType() {
        if (!this.allOpenTypeSelected) {
            this.queryData.selectedType = ["710RESTRICTED","710UNRESTRICTED","CERTIFICATION","DMTYPE","TITLE","TEST","DOCUMENT","PRAP"];
            this.allOpenTypeSelected = true;
            this.toggleBtn2 = this.vari[0].CLEAR;
        } else {
            this.queryData.selectedType = "";
            this.toggleBtn2 = this.vari[0].ALL_TYPE;
            this.allOpenTypeSelected = false;
        }

    }
    openDMNumberFindForm() {
            angular.element( '#dmNumberQuery' ).modal( 'show' );
            openDmNumberFindForm( this );
    }

    dmNumberFindFormGridClickOK(data) {
        this.queryData.dmsn = data.dmsn;
    }
    clearQueryData() {
        this.queryData = [];
    }
}

export default dmVoidDocumentQueryController;