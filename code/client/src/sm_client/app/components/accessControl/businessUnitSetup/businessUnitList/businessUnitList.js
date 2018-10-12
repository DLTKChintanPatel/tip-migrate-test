// LINT_TAG BC8D5762AF7AF342CD87F0FC15A84532019A3AF29FB27E20A378EA87701D58C4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitListComponent from './businessUnitList.component';
import businessUnitListService from './businessUnitList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';
import TreeList from '../../../treeList/treeList';

let businessUnitList = angular.module('businessUnitList', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable','treeList'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.businessunitsetup.businessunitlist', {
                url: '/businessunitlist',
                abstract: false,
                template: '<businessunitlist></businessunitlist>'
            });
    })
    .directive('businessunitlist', businessUnitListComponent)
    .factory('businessUnitListService', businessUnitListService.factory);

export default businessUnitList;