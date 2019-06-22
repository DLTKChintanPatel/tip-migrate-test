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