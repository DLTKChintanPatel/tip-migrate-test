// LINT_TAG AB8CF58C14FE4FD4882BB292E37A231DA83C100E8A222D5CB18FC4BD66279D27
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitAutomationInterfaceComponent from './businessUnitAutomationInterface.component';
import businessUnitAutomationInterfaceService from './businessUnitAutomationInterface.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';

let businessUnitAutomationInterface = angular.module('businessUnitAutomationInterface', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitinterface.businessunitautomationinterface', {
                url: '/businessunitautomationinterface',
                abstract: false,
                template: '<businessunitautomationinterface></businessunitautomationinterface>'
            });
    })
    .directive('businessunitautomationinterface', businessUnitAutomationInterfaceComponent)
    .factory('businessUnitAutomationInterfaceService', businessUnitAutomationInterfaceService.factory);

export default businessUnitAutomationInterface;