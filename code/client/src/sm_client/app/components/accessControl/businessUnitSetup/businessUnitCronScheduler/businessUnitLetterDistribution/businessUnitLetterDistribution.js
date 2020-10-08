// LINT_TAG 78053C14B47CDF5869D18243811C93C8C6717FF9C40A0D06AD30B3817E6842A8
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import businessUnitLetterDistributionComponent from './businessUnitLetterDistribution.component.js';
import businessUnitLetterDistributionDomain from './businessUnitLetterDistribution.domain';
import businessUnitLetterDistributionService from './businessUnitLetterDistribution.svc';
import 'angular-ui-sortable';
import agentLog from './agentLog/agentLog';
import schedule from './schedule/schedule';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let businessUnitLetterDistribution = angular.module( 'app.businessUnitLetterDistribution', [
    'ui.router',
    'ui.bootstrap',
    agentLog.name,
    schedule.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitletterdistribution', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitletterdistribution/agentlog');
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitletterdistribution', {
                "url":      '/businessunitletterdistribution',
                "template": '<businessunitletterdistribution></businessunitletterdistribution>'
            } );
    } )
    .directive( 'businessunitletterdistribution', businessUnitLetterDistributionComponent )
    .factory( 'businessUnitLetterDistributionDomain', businessUnitLetterDistributionDomain.factory )
    .factory( 'businessUnitLetterDistributionService', businessUnitLetterDistributionService.factory );
export default businessUnitLetterDistribution;
