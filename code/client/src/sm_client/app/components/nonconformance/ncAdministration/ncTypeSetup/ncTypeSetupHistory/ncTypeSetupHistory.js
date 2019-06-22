// LINT_TAG 80D5F61C97B36DD5353124704F1D7AE52DF60DBDFB625634F6B789FA4AB950D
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