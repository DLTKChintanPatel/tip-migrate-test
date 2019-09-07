// LINT_TAG 6CD63EBA14F163CB203A9043DECDF68DCA3E6773734ACD6E841D647AD4271E61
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
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitsrmonthlyresult', {
                "abstract": true,
                "url":      '/businessunitsrmonthlyresult',
                "template": '<businessunitsrmonthlyresult></businessunitsrmonthlyresult>'
            } );
    } )
    .directive( 'businessunitsrmonthlyresult', businessUnitSrMonthlyResultComponent )
    .factory( 'businessUnitSrMonthlyResultDomain', businessUnitSrMonthlyResultDomain.factory )
    .factory( 'businessUnitSrMonthlyResultService', businessUnitSrMonthlyResultService.factory );
export default businessUnitSrMonthlyResult;
