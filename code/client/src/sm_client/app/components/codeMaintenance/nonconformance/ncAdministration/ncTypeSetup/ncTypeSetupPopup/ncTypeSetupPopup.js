// LINT_TAG 2FF2C7FA9B2D733BF4F1AC7861093334716B4D132915014006934A959BC91D9E
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupPopupComponent from './ncTypeSetupPopup.component';
import ncTypeSetupPopupService from './ncTypeSetupPopup.svc';

let nctypesetuppopup = angular.module( 'nctypesetuppopup', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetuppopup', {
                //"abstract": true,
                "url":      '/popup',
                "template": '<nctypesetuppopup></nctypesetuppopup>'
            } );
    } )
    .directive( 'nctypesetuppopup', ncTypeSetupPopupComponent )
    .factory( 'ncTypeSetupPopupService', ncTypeSetupPopupService.factory );
export default nctypesetuppopup;