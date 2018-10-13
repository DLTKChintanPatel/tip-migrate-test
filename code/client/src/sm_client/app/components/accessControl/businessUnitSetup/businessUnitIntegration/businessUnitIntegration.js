// LINT_TAG 9637AE0A0C2A80DC68E02987BF665206C1EFD15469E7C644B087824131111C31
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitIntegrationComponent from './businessUnitIntegration.component';
import businessUnitIntegrationService from './businessUnitIntegration.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let businessUnitIntegration = angular.module('businessUnitIntegration', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitintegration', {
                url: '/businessunitintegration',
                abstract: false,
                template: '<businessunitintegration></businessunitintegration>'
            });
    })
    .directive('businessunitintegration', businessUnitIntegrationComponent)
    .factory('businessUnitIntegrationService', businessUnitIntegrationService.factory);

export default businessUnitIntegration;