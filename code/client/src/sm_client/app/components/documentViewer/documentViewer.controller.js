// LINT_TAG ED6A3ED0ABCB14E063C8672FC8B4E0828FFE556BC5AFCE2A77AC0280BC0A3C70
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../grid/grid.controller';
import { openReassignModal } from '../common/reassigneeFindForm/reassigneeFindForm.controller';

class DocumentViewerController extends ComponentController {
    constructor ( name, dataService, documentviewerdomain, documentviewerservice, $state, $stateParams, $q, $scope, $timeout ) {
        super( name, dataService, $state, $q, $scope );
        this.domain = documentviewerdomain;
        this.Scope = $scope.vm;
        // this.$stateParams = $stateParams;
        this.dataService = dataService;
        this.userData = this.dataService.getUser() ? this.dataService.getUser().getUserData() : null;
        this.documentViewerService = documentviewerservice;
        this.vari = this.dataService.returnLanguage();
        this.getPwadmin();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();

        if (this.userData && this.userData.dmViewerOnly) {
            angular.element("#stickySidebar").hide();
            angular.element('#pageContent').addClass("no-margin");
        }
    }

    getPwadmin () {
        if (this.userData) {
            let params = {
                "loginId":      this.userData.loginId,
                "businessUnit": this.userData.businessUnit
            };

            this.dataService.getDmPwAdmin(params)
                .then(data => {
                    $log.info('get pwadmin: ', data);
                    if (data.message) {
                        this.$state.go('error', { "data": data.message });
                    } else {
                        this.domain.setDmPwadmin(data.data.dmPwadmin);
                    }
                });
        }
    }
}

export default DocumentViewerController;
