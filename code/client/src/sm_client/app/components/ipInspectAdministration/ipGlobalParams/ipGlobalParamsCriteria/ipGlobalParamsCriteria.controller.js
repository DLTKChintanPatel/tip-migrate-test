// LINT_TAG C76C5109282C2C1E08ABECDB9B121360B530E32BF04615415835FB9B2A9A3E66
'use strict';
import $log from 'hlog';
import IpGlobalParamsController from '../ipGlobalParams.controller';
import { openPersonApprovalGroupModal } from '../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class IpGlobalParamsCriteriaController extends IpGlobalParamsController {
    constructor(ipGlobalParamsCriteriaService, dataService, $state, ipglobalparamsdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('ipGlobalParamsCriteria', dataService, ipglobalparamsdomain, ipGlobalParamsCriteriaService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.$state = $state;
        this.domain = ipglobalparamsdomain;
        this.ipGlobalParamsCriteriaService = ipGlobalParamsCriteriaService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.userData = this.dataService.getUser().getUserData();
        this.dataService = dataService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("ipGlobalParamsCriteria tip:logout");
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

        $scope.$on( 'LANGUAGE_READY', function () {
            self.vari = self.dataService.returnLanguage();
        } );

        // $scope.$on('CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED', function(event,arg){
        //     self.changeSelectedRow();
        //  });
    }

    openApprovalGroupFindForm() {
        openPersonApprovalGroupModal(this, "APPROVAL_FIND_FORM", true);
    }

    approvalGroupClickOk(data) {
        if (data) {
            this.domain.selectedListRow.approvalGroup = data.apprGrp;
            this.dataChanged();
        }
    }

    cleanup ( eventType, event ) {
        return this.cleanupHandlerEvent ( eventType, event ) ;
    }
}

export default IpGlobalParamsCriteriaController;
