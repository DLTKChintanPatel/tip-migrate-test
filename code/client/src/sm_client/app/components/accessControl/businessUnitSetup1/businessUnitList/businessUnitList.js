// LINT_TAG DAEF389D53395FA343A50B47EE517791413460708C6C007319EEC1CA55AD5E00
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import businessUnitListComponent from './businessUnitList.component';
import businessUnitListService from './businessUnitList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
                template: '<businessunitlist></businessunitlist>',
                "params": {
                    accessType : null,  
                },
            });
    })
    .directive('businessunitlist', businessUnitListComponent)
    .factory('businessUnitListService', businessUnitListService.factory);

export default businessUnitList;