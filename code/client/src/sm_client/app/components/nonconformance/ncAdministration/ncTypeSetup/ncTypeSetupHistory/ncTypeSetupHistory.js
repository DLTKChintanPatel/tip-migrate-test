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
                //"abstract": true,
                "url":      '/history',
                "template": '<nctypesetuphistory></nctypesetuphistory>'
            } );
    } )
    .directive( 'nctypesetuphistory', ncTypeSetupHistoryComponent )
    .factory( 'ncTypeSetupHistoryService', ncTypeSetupHistoryService.factory );
export default nctypesetuphistory;