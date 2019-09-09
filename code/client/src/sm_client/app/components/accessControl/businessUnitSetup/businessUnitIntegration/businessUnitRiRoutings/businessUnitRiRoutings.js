// LINT_TAG 1B16D500EFB229F318E35EF960627129DC0044C69E90195317A591BA727DA4B4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import businessUnitRiRoutingsComponent from './businessUnitRiRoutings.component.js';
import businessUnitRiRoutingsDomain from './businessUnitRiRoutings.domain';
import businessUnitRiRoutingsService from './businessUnitRiRoutings.svc';
import 'angular-ui-sortable';
import agentLog from './agentLog/agentLog';
import options from './options/options';
import schedule from './schedule/schedule';
import messageDialogBox from '../../../../messageDialogBox/messageDialogBox';

let businessUnitRiRoutings = angular.module( 'app.businessUnitRiRoutings', [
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
            .state('app.accesscontrol.businessunitsetup.businessunitintegration.businessunitriroutings', {
                "abstract": true,
                "url":      '/businessunitriroutings',
                "template": '<businessunitriroutings></businessunitriroutings>'
            } );
    } )
    .directive( 'businessunitriroutings', businessUnitRiRoutingsComponent )
    .factory( 'businessUnitRiRoutingsDomain', businessUnitRiRoutingsDomain.factory )
    .factory( 'businessUnitRiRoutingsService', businessUnitRiRoutingsService.factory );
export default businessUnitRiRoutings;
