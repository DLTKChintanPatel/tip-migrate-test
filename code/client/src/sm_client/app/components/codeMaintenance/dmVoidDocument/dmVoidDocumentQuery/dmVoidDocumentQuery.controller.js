// LINT_TAG C005BA5A4BCCF21C87440DD2631BC8BE412861DD9D16A21B0E33B436FC757A84
'use strict';
import $log from 'hlog';
import dmVoidDocumentController from '../dmVoidDocument.controller';
import { openNonconformanceFindForm } from '../../../common/nonconformanceFindForm/nonconformanceFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';
import { openDMCategoryFindForm } from '../../../common/dmCategoryFindForm/dmCategoryFindForm.controller';
import { openDmNumberFindForm } from '../../../common/dmNumberFindForm/dmNumberFindForm.controller.js';
import { openReassignModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';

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
        this.allOpenStatusSelected = true;
        this.allOpenTypeSelected = false;
        if (!this.$state.previousState.name.includes("app.dmvoiddocument")) {
            this.domain.clear();
        }
        if (!this.domain.toggleBtn) {
            this.domain.toggleBtn = this.vari[0].CLEAR;
        }
        if (!this.domain.toggleBtn2) {
            this.domain.toggleBtn2 = this.vari[0].ALL_TYPE;
        }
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
        if (!this.domain.dmTypeList || this.domain.dmTypeList.length == 0) {
            this.getDmTypeList();
        }
        this.domain.queryData.selectedStatus = [ "WE", "WA", "WR" ];
        this.dmNumberMRUValues = this.dataService.getMRUList("dmNumberMRU");
    }

    getDmTypeList() {
        let request = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getDmTypeList(request)
            .then(data => {
                if (data.data.message) {
                    this.$state.go('error', { "data": data.data.message });
                } else {
                    this.domain.dmTypeCodeList = data.data.dmTypeList;
                    this.domain.dmTypeList = data.data.dmTypeList.map(row => row.dmTypeCode);
                }
            });
    }

    queryNonconform() {
        if (this.domain.queryData.selectedStatus && this.domain.queryData.selectedStatus.length) {
            if (this.domain.queryData.dmsn) {
                this.dataService.addMRUEntry('dmNumberMRU', this.domain.queryData.dmsn);
            }
            let params = {
                "dmsn":                this.domain.queryData.dmsn ? this.domain.queryData.dmsn : null,
                "docTitle":            this.domain.queryData.docTitle ? this.domain.queryData.docTitle : null,
                "filename":            this.domain.queryData.filename ? this.domain.queryData.filename : null,
                "dmCategory":          this.domain.queryData.dmCategory ? this.domain.queryData.dmCategory : null,
                "deptNumber":          this.domain.queryData.deptNumber ? this.domain.queryData.deptNumber : null,
                "docAuthor":           this.domain.queryData.docAuthor ? this.domain.queryData.docAuthor : null,
                "owner":               this.domain.queryData.owner ? this.domain.queryData.owner : null,
                "whoResp":             this.domain.queryData.whoResp ? this.domain.queryData.whoResp : null,
                "documentIdentifier":  this.domain.queryData.documentIdentifier ? this.domain.queryData.documentIdentifier : null,
                "businessUnit":        this.userData.businessUnit,
                "dmStatusList":        this.domain.queryData.selectedStatus ? this.domain.queryData.selectedStatus : null,
                "dmTypeList":          this.domain.queryData.selectedType ? this.domain.queryData.selectedType : [],
                "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
            };
            this.dataService.fetchDmVoidDocumentList(params)
                .then(data => {
                    $log.info('getDmVoidDocumentList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#dmVoidDocumentQueryWarningModal').modal('show');
                    } else {
                        this.domain.VoidDocumentList = data.data.dmDocumentList;
                        this.domain.selectedVoidDocument = {};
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

    lookupAssignedTo(from) {
        $log.info("lookupAssignedTo");
        this.from = from;
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }
    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (this.from === 'docAuthor') {
            this.domain.queryData.docAuthor = rows[0].loginId;
        } else if (this.from === 'owner') {
            this.domain.queryData.owner = rows[0].loginId;
        }
    }

    openDepartmentFindForm() {
        angular.element('#departmentQuery').modal('show');
        openDepartmentFindForm(this);
    }

    departmentFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.queryData.deptNumber = selectedRows[0].deptNumber;
        }
        angular.element('#departmentQuery').modal('hide');
    }

    openDMCategoryFindForm() {
        angular.element('#dmCategoryQuery').modal('show');
        openDMCategoryFindForm(this);
    }

    dmCategoryFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.queryData.dmCategory = selectedRows[0].dmCategory;
        }
        angular.element('#dmCategoryQuery').modal('hide');
    }

    //Find Form End

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.domain.queryData.selectedStatus = [ "WE", "WA", "WR" ];
            this.allOpenStatusSelected = true;
            this.domain.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.domain.queryData.selectedStatus = [];
            this.domain.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }

    selectAllOpenType() {
        if (!this.allOpenTypeSelected) {
            this.domain.queryData.selectedType = this.domain.dmTypeList.slice();
            this.allOpenTypeSelected = true;
            this.domain.toggleBtn2 = this.vari[0].CLEAR;
        } else {
            this.domain.queryData.selectedType = [];
            this.domain.toggleBtn2 = this.vari[0].ALL_TYPE;
            this.allOpenTypeSelected = false;
        }
    }
    openDMNumberFindForm() {
        angular.element( '#dmNumberQuery' ).modal( 'show' );
        openDmNumberFindForm( this );
    }

    dmNumberFindFormGridClickOK(data) {
        this.domain.queryData.dmsn = data.dmsn;
    }

    openReassignModal() {
        angular.element('#findAssigneeModel').modal('show');
        openReassignModal('DM', this, 'DM_VOID_DOCUMENT');
    }

    approvalGroupFindFormGridClickOK(data) {
        this.domain.queryData.whoResp = data;
    }

    clearQueryData() {
        this.domain.queryData = [];
        this.domain.toggleBtn = this.vari[0].CLEAR;
        this.domain.toggleBtn2 = this.vari[0].ALL_TYPE;
        this.allOpenStatusSelected = true;
        this.allOpenTypeSelected = false;
        this.domain.queryData.selectedStatus = [ "WE", "WA", "WR" ];
    }
}

export default dmVoidDocumentQueryController;