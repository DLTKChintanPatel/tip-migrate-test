// LINT_TAG 37B843CBB60D2B0C078E113335C4D249F33EB6DE209E0C8EF2B107B11D973C05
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
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitriroutings', '/app/accesscontrol/businessunitsetup/businessunitcronscheduler/businessunitriroutings/agentlog');
        $urlRouterProvider.otherwise( '/' );

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitcronscheduler.businessunitriroutings', {
                "url":      '/businessunitriroutings',
                "template": '<businessunitriroutings></businessunitriroutings>'
            } );
    } )
    .directive( 'businessunitriroutings', businessUnitRiRoutingsComponent )
    .factory( 'businessUnitRiRoutingsDomain', businessUnitRiRoutingsDomain.factory )
    .factory( 'businessUnitRiRoutingsService', businessUnitRiRoutingsService.factory );
export default businessUnitRiRoutings;
