// LINT_TAG C9CBE42076D42A095D106DEB7E2DB78BD1EFA4390769B3EE79F98F2C7F3C327D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import businessUnitSrMonthlyResultComponent from './businessUnitSrMonthlyResult.component.js';
import businessUnitSrMonthlyResultDomain from './businessUnitSrMonthlyResult.domain';
import businessUnitSrMonthlyResultService from './businessUnitSrMonthlyResult.svc';
import 'angular-ui-sortable';
import agentLog from './agentLog/agentLog';
import calculateSr from './calculateSr/calculateSr';
import schedule from './schedule/schedule';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let businessUnitSrMonthlyResult = angular.module( 'app.businessUnitSrMonthlyResult', [
    'ui.router',
    'ui.bootstrap',
    agentLog.name,
    calculateSr.name,
    schedule.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitsrmonthlyresult/agentlog');
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitsrmonthlyresult', {
                "url":      '/businessunitsrmonthlyresult',
                "template": '<businessunitsrmonthlyresult></businessunitsrmonthlyresult>'
            } );
    } )
    .directive( 'businessunitsrmonthlyresult', businessUnitSrMonthlyResultComponent )
    .factory( 'businessUnitSrMonthlyResultDomain', businessUnitSrMonthlyResultDomain.factory )
    .factory( 'businessUnitSrMonthlyResultService', businessUnitSrMonthlyResultService.factory );
export default businessUnitSrMonthlyResult;
