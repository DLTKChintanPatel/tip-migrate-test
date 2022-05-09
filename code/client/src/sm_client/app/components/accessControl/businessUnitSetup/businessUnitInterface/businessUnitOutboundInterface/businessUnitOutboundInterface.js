// LINT_TAG 76C1F7BF10C18B7804C6C0CA6D7C80A02DFE8319A3066BA2595667DCD0C6011C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitOutboundInterfaceComponent from './businessUnitOutboundInterface.component';
import businessUnitOutboundInterfaceService from './businessUnitOutboundInterface.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';

let businessUnitOutboundInterface = angular.module('businessUnitOutboundInterface', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitinterface.businessunitoutboundinterface', {
                url: '/businessunitoutboundinterface',
                abstract: false,
                template: '<businessunitoutboundinterface></businessunitoutboundinterface>'
            });
    })
    .directive('businessunitoutboundinterface', businessUnitOutboundInterfaceComponent)
    .factory('businessUnitOutboundInterfaceService', businessUnitOutboundInterfaceService.factory);

export default businessUnitOutboundInterface;