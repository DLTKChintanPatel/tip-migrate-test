// LINT_TAG D7128F3F19848325D6F09EFFD180505F378E41A1F6DCD700F6215BD6F0A5D489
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
        this.userData = this.dataService.getUser().getUserData();
        this.documentViewerService = documentviewerservice;
        this.vari = this.dataService.returnLanguage();
        this.getPwadmin();

        if ( !this.vari ) {
            this.initLanguage( $timeout );
        }

        super.activate();

        if (this.userData.dmViewerOnly) {
            angular.element("#stickySidebar").hide();
            angular.element('#pageContent').addClass("no-margin");
        }
    }

    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getDmPwAdmin( params )
            .then( data => {
                $log.info( 'get pwadmin: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.setDmPwadmin( data.data.dmPwadmin );
                }
            } );
    }
}

export default DocumentViewerController;
