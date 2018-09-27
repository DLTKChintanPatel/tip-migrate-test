// LINT_TAG ADF8CA4EAF821FBC5A9101D08F93E4C05295C5E7F9165C6048B725EC9E898A0C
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