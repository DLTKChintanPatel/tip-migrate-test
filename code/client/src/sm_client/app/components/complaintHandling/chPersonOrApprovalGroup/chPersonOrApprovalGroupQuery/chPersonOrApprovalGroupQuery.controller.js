// LINT_TAG FF6D8CE1794951575D81007D9A5B2229595C03D665226737ACC449F6121F3078

'use strict';
import ChPersonOrApprovalGroupController from '../chPersonOrApprovalGroup.controller';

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
                ...this.domain.query.person,
                businessUnit: this.userData.businessUnit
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
                ...this.domain.approvalGroup,
                businessUnit: this.userData.businessUnit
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
        this.query = {
            person: {
                orderBy: "department"
            },
            approvalGroup: {}
        };
    }
}

export default ChPersonOrApprovalGroupQueryController;