// LINT_TAG AB8CF58C14FE4FD4882BB292E37A231DA83C100E8A222D5CB18FC4BD66279D27
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitGeneralInterfaceComponent from './businessUnitGeneralInterface.component';
import businessUnitGeneralInterfaceService from './businessUnitGeneralInterface.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';

let businessUnitGeneralInterface = angular.module('businessUnitGeneralInterface', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitinterface.businessunitgeneralinterface', {
                url: '/businessunitgeneralinterface',
                abstract: false,
                template: '<businessunitgeneralinterface></businessunitgeneralinterface>'
            });
    })
    .directive('businessunitgeneralinterface', businessUnitGeneralInterfaceComponent)
    .factory('businessUnitGeneralInterfaceService', businessUnitGeneralInterfaceService.factory);

export default businessUnitGeneralInterface;