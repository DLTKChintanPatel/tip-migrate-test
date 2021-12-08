// LINT_TAG 4DCF6884EE42D5ACC626D67DC7089580F525F43DEA57E8106E5DF37C4DB30CD3

'use strict';
import ChPersonOrApprovalGroupController from '../chPersonOrApprovalGroup.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openDepartmentFindForm } from '../../../common/departmentFindForm/departmentFindForm.controller';

class ChPersonOrApprovalGroupQueryController extends ChPersonOrApprovalGroupController {
    constructor ( dataService, chPersonOrApprovalGroupDomain, chPersonOrApprovalGroupService, chPersonOrApprovalGroupQueryService, $state, $stateParams, $q, $scope, messageDialogBoxService) {
        super( 'chPersonOrApprovalGroupQuery', dataService, chPersonOrApprovalGroupDomain, chPersonOrApprovalGroupService, $state, $stateParams, $q, $scope, messageDialogBoxService);
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain = chPersonOrApprovalGroupDomain;
        this.Scope = $scope;
        this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.chPersonOrApprovalGroupQueryService = chPersonOrApprovalGroupQueryService;
        this.vari = this.dataService.returnLanguage();

        this.domain.isScreenReadOnly = $stateParams && $stateParams.accessType && $stateParams.accessType == "E";

        $scope.$on( 'tip:logout', () => {
            $log.info( "chPersonOrApprovalGroupQuery tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        });

        let self = this;
    }

    queryData() {
        if (this.domain.queryScreen === 'P') {
            const params = {
                "loginid":      this.domain.query.person.loginId,
                "deptNum":      this.domain.query.person.deptNum,
                "firstname":    this.domain.query.person.firstName,
                "lastname":     this.domain.query.person.lastName,
                "orderBy":      this.domain.query.person.orderBy,
                "businessUnit": this.userData.businessUnit,
                "queryLbu":     this.domain.query.usingChildren
            };
            this.chPersonOrApprovalGroupQueryService.getChPersonList(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.chPersonOrApprovalGroupGridData = data.chPersonList;
                    this.$state.go('app.chpersonorapprovalgroup.chpersonorapprovalgrouplist');
                }
            });
        } else if (this.domain.queryScreen === 'A') {
            const params = {
                "approvalGroup": this.domain.query.approvalGroup.approvalGroup,
                "description":   this.domain.query.approvalGroup.description,
                "businessUnit":  this.userData.businessUnit,
                "queryLbu":      this.domain.query.usingChildren
            };
            this.chPersonOrApprovalGroupQueryService.getChApprovalGroupList(params).then(data => {
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] || data.message;
                    this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.chPersonOrApprovalGroupGridData = data.approvalGroupList;
                    this.$state.go('app.chpersonorapprovalgroup.chpersonorapprovalgrouplist');
                }
            });
        }
    }

    clearQuery() {
        this.domain.queryScreen = 'P';
        this.domain.query = {
            "person": {
                "orderBy": "department"
            },
            "approvalGroup": {},
            "usingChildren": false
        };
    }

    openLoginIdFindForm() {
        openLoginIdFindForm(this, false);
        angular.element('#loginIdQuery').modal('show');
    }

    loginIdFindFormGridClickOK(rows) {
        angular.element('#loginIdQuery').modal('hide');
        if (rows && rows[0] && rows[0].loginId) {
            this.domain.query.person.loginId = rows[0].loginId;
        }
    }

    openDepartmentFindForm() {
        angular.element('#departmentQuery').modal('show');
        openDepartmentFindForm(this);
    }

    departmentFindFormGridClickOK(selectedRows) {
        if (selectedRows && selectedRows[0] && selectedRows[0].deptNumber) {
            this.domain.query.person.deptNum = selectedRows[0].deptNumber;
        }
        angular.element('#departmentQuery').modal('hide');
    }
}

export default ChPersonOrApprovalGroupQueryController;