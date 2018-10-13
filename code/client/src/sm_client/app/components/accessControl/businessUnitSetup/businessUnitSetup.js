// LINT_TAG 75C00AFC6830EC32DC20D855DE47D789A5D41DA2D7F527CC84C461E88093F07D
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
        businessUnitIntegration.name
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup', {
                url: '/businessunitsetup',
                abstract: false,
                template: '<businessunitsetup></businessunitsetup>'
            });
    })
    .directive('businessunitsetup', businessUnitSetupComponent)
    .factory('businessUnitSetupService', businessUnitSetupService.factory)
    .factory('businessUnitSetupDomain', businessUnitSetupDomain.factory);

export default businessUnitSetup;