// LINT_TAG A1B5001D6CF34E0533533015CA7963B043E44C6DBD2506F2C1B53D43162E3389
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import businessUnitAutoSamplingComponent from './businessUnitAutoSampling.component.js';
import businessUnitAutoSamplingDomain from './businessUnitAutoSampling.domain';
import businessUnitAutoSamplingService from './businessUnitAutoSampling.svc';
import 'angular-ui-sortable';
import agentLog from './agentLog/agentLog';
import options from './options/options';
import schedule from './schedule/schedule';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let businessUnitAutoSampling = angular.module( 'app.businessUnitAutoSampling', [
    'ui.router',
    'ui.bootstrap',
    agentLog.name,
    options.name,
    schedule.name,
    messageDialogBox.name
] )
    .config( ( $stateProvider, $urlRouterProvider )=>{
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitautosampling', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitautosampling/agentlog');
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitautosampling', {
                "url":      '/businessunitautosampling',
                "template": '<businessunitautosampling></businessunitautosampling>'
            } );
    } )
    .directive( 'businessunitautosampling', businessUnitAutoSamplingComponent )
    .factory( 'businessUnitAutoSamplingDomain', businessUnitAutoSamplingDomain.factory )
    .factory( 'businessUnitAutoSamplingService', businessUnitAutoSamplingService.factory );
export default businessUnitAutoSampling;
