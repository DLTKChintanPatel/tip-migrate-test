// LINT_TAG BA0D9A1CC403C083665CFC3154DD668A5CD8B74CB69A8DF4994D8CC2604E9FC3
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
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitautosampling', {
                "abstract": true,
                "url":      '/businessunitautosampling',
                "template": '<businessunitautosampling></businessunitautosampling>'
            } );
    } )
    .directive( 'businessunitautosampling', businessUnitAutoSamplingComponent )
    .factory( 'businessUnitAutoSamplingDomain', businessUnitAutoSamplingDomain.factory )
    .factory( 'businessUnitAutoSamplingService', businessUnitAutoSamplingService.factory );
export default businessUnitAutoSampling;
