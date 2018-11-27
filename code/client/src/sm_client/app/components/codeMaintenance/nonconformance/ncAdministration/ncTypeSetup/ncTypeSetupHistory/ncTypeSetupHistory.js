// LINT_TAG 651D955772776BA783306D075C22AE6AB4EADE475EFAC415A985E1F79A7A8AD0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import ncTypeSetupHistoryComponent from './ncTypeSetupHistory.component';
import ncTypeSetupHistoryService from './ncTypeSetupHistory.svc';

let nctypesetuphistory = angular.module( 'nctypesetuphistory', [
    'ui.router',
    'ui.bootstrap'
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state( 'app.nctypesetup.nctypesetuphistory', {
                "url":      '/history',
                "template": '<nctypesetuphistory></nctypesetuphistory>'
            } );
    } )
    .directive( 'nctypesetuphistory', ncTypeSetupHistoryComponent )
    .factory( 'ncTypeSetupHistoryService', ncTypeSetupHistoryService.factory );
export default nctypesetuphistory;