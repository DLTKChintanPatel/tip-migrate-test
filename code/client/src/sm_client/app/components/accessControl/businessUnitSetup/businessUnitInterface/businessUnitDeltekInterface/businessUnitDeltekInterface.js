// LINT_TAG 76C1F7BF10C18B7804C6C0CA6D7C80A02DFE8319A3066BA2595667DCD0C6011C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitDeltekInterfaceComponent from './businessUnitDeltekInterface.component';
import businessUnitDeltekInterfaceService from './businessUnitDeltekInterface.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';

let businessUnitDeltekInterface = angular.module('businessUnitDeltekInterface', [
    'ui.router',
    'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitinterface.businessunitdeltekinterface', {
                "url":      '/businessunitdeltekinterface',
                "abstract": false,
                "template": '<businessunitdeltekinterface></businessunitdeltekinterface>'
            });
    })
    .directive('businessunitdeltekinterface', businessUnitDeltekInterfaceComponent)
    .factory('businessUnitDeltekInterfaceService', businessUnitDeltekInterfaceService.factory);

export default businessUnitDeltekInterface;