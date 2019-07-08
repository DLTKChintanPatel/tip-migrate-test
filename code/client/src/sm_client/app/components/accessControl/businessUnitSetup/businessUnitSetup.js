// LINT_TAG 6CF8A836692547014AF958E95241B51032203A576DA6EFD8E4D695D7BEAA91E2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitSetupComponent from './businessUnitSetup.component';
import businessUnitSetupDomain from './businessUnitSetup.domain';
import businessUnitSetupService from './businessUnitSetup.svc';
import businessUnitList from './businessUnitList/businessUnitList';
import businessUnitSetupDetails from './businessUnitSetupDetails/businessUnitSetupDetails';
import businessUnitIntegration from './businessUnitIntegration/businessUnitIntegration';
import businessUnitInterface from './businessUnitInterface/businessUnitInterface';
import businessUnitActivation from './businessUnitActivation/businessUnitActivation';
import businessUnitAutomationInterface from './businessUnitInterface/businessUnitAutomationInterface/businessUnitAutomationInterface';
import businessUnitGeneralInterface from './businessUnitInterface/businessUnitGeneralInterface/businessUnitGeneralInterface';
import businessUnitOutboundInterface from './businessUnitInterface/businessUnitOutboundInterface/businessUnitOutboundInterface';
import businessUnitOracleInterface from './businessUnitInterface/businessUnitOracleInterface/businessUnitOracleInterface';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
// import Grid from '../../grid/grid';

let businessUnitSetup = angular.module('app.accesscontrol.businessunitsetup', [
    'ui.router',
    'ui.bootstrap',
    businessUnitList.name,
    businessUnitSetupDetails.name,
    businessUnitActivation.name,
    businessUnitIntegration.name,
    businessUnitInterface.name,
    businessUnitGeneralInterface.name,
    businessUnitAutomationInterface.name,
    businessUnitOracleInterface.name,
    businessUnitOutboundInterface.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup', {
                "url":      '/businessunitsetup',
                "abstract": false,
                "template": '<businessunitsetup></businessunitsetup>'
            });
    })
    .directive('businessunitsetup', businessUnitSetupComponent)
    .factory('businessUnitSetupService', businessUnitSetupService.factory)
    .factory('businessUnitSetupDomain', businessUnitSetupDomain.factory);

export default businessUnitSetup;