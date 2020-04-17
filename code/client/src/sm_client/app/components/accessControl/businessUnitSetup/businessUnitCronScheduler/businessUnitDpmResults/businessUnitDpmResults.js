// LINT_TAG 9DFF8B4EA8222FE133731BBD9DA2F408A6D27AA626BD1AB37546807E4E01EEFC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import businessUnitDpmResultsComponent from './businessUnitDpmResults.component.js';
import businessUnitDpmResultsDomain from './businessUnitDpmResults.domain';
import businessUnitDpmResultsService from './businessUnitDpmResults.svc';
import 'angular-ui-sortable';
import agentLog from './agentLog/agentLog';
import schedule from './schedule/schedule';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let businessUnitDpmResults = angular.module( 'app.businessUnitDpmResults', [
    'ui.router',
    'ui.bootstrap',
    agentLog.name,
    schedule.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitdpmresults', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitdpmresults/agentlog');
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitdpmresults', {
                "url":      '/businessunitdpmresults',
                "template": '<businessunitdpmresults></businessunitdpmresults>'
            } );
    } )
    .directive( 'businessunitdpmresults', businessUnitDpmResultsComponent )
    .factory( 'businessUnitDpmResultsDomain', businessUnitDpmResultsDomain.factory )
    .factory( 'businessUnitDpmResultsService', businessUnitDpmResultsService.factory );
export default businessUnitDpmResults;
