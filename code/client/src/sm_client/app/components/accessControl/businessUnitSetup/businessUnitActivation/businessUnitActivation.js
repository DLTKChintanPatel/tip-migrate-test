// LINT_TAG 599E5A8AEC1CF94C3CEAD2894A743508697280A1574B7356546A45C3940846CD
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitActivationComponent from './businessUnitActivation.component';
import businessUnitActivationService from './businessUnitActivation.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import TreeList from '../../../treeList/treeList';

let businessUnitActivation = angular.module('businessUnitActivation', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable','treeList'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitactivation', {
                url: '/businessunitactivation',
                abstract: false,
                template: '<businessunitactivation></businessunitactivation>'
            });
    })
    .directive('businessunitactivation', businessUnitActivationComponent)
    .factory('businessUnitActivationService', businessUnitActivationService.factory);

export default businessUnitActivation;