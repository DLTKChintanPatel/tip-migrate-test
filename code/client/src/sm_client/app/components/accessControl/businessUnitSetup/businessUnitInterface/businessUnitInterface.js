// LINT_TAG 2D14F94D2B40863C0361CD478F7FF9348B442435975DE565982E95F221982485
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitInterfaceComponent from './businessUnitInterface.component';
import businessUnitInterfaceService from './businessUnitInterface.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import TreeList from '../../../treeList/treeList';

let businessUnitInterface = angular.module('businessUnitInterface', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable','treeList'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.when('/app/accesscontrol/businessunitsetup/businessunitinterface', '/app/accesscontrol/businessunitsetup/businessunitinterface/businessunitgeneralinterface');
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitinterface', {
                url: '/businessunitinterface',
                abstract: false,
                template: '<businessunitinterface></businessunitinterface>'
            });
    })
    .directive('businessunitinterface', businessUnitInterfaceComponent)
    .factory('businessUnitInterfaceService', businessUnitInterfaceService.factory);

export default businessUnitInterface;