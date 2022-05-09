// LINT_TAG 76C1F7BF10C18B7804C6C0CA6D7C80A02DFE8319A3066BA2595667DCD0C6011C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitOracleInterfaceComponent from './businessUnitOracleInterface.component';
import businessUnitOracleInterfaceService from './businessUnitOracleInterface.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';

let businessUnitOracleInterface = angular.module('businessUnitOracleInterface', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitinterface.businessunitoracleinterface', {
                "url":      '/businessunitoracleinterface',
                "abstract": false,
                "template": '<businessunitoracleinterface></businessunitoracleinterface>'
            });
    })
    .directive('businessunitoracleinterface', businessUnitOracleInterfaceComponent)
    .factory('businessUnitOracleInterfaceService', businessUnitOracleInterfaceService.factory);

export default businessUnitOracleInterface;