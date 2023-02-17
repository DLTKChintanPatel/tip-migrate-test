// LINT_TAG AB8CF58C14FE4FD4882BB292E37A231DA83C100E8A222D5CB18FC4BD66279D27
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitSetupDetailsComponent from './businessUnitSetupDetails.component';
import businessUnitSetupDetailsService from './businessUnitSetupDetails.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import TreeList from '../../../treeList/treeList';

let businessUnitSetupDetails = angular.module('businessUnitSetupDetails', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable','treeList'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitsetupdetails', {
                url: '/businessunitsetupdetails',
                abstract: false,
                template: '<businessunitsetupdetails></businessunitsetupdetails>'
            });
    })
    .directive('businessunitsetupdetails', businessUnitSetupDetailsComponent)
    .factory('businessUnitSetupDetailsService', businessUnitSetupDetailsService.factory);

export default businessUnitSetupDetails;