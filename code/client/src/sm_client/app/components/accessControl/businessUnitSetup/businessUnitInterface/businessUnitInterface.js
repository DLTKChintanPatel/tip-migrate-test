// LINT_TAG AB8CF58C14FE4FD4882BB292E37A231DA83C100E8A222D5CB18FC4BD66279D27
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitInterfaceComponent from './businessUnitInterface.component';
import businessUnitInterfaceService from './businessUnitInterface.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import TreeList from '../../../treeList/treeList';

let businessUnitInterface = angular.module('businessUnitInterface', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable','treeList'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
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