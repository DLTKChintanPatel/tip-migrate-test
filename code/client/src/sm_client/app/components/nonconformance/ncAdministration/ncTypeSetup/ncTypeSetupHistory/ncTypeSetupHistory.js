// LINT_TAG C81C178D04252BC696F849430CDB95AB51330C2491B4A9C2F95A8D0A261189E1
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