// LINT_TAG C2635943EB71149D57A226A8A408D69BE6C9DF2FF25AB18BA3856114B5801551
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
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitdpmresults', {
                "abstract": true,
                "url":      '/businessunitdpmresults',
                "template": '<businessunitdpmresults></businessunitdpmresults>'
            } );
    } )
    .directive( 'businessunitdpmresults', businessUnitDpmResultsComponent )
    .factory( 'businessUnitDpmResultsDomain', businessUnitDpmResultsDomain.factory )
    .factory( 'businessUnitDpmResultsService', businessUnitDpmResultsService.factory );
export default businessUnitDpmResults;
