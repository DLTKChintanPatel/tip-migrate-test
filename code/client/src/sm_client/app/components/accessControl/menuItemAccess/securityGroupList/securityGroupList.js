// LINT_TAG CD9C167DFE0CD886F52625CAA517362F9D3878A85534568F6F52DCA233762AF6
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import securityGroupListComponent from './securityGroupList.component';
import securityGroupListService from './securityGroupList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import 'angular-ui-sortable';
// import Grid from '../../grid/grid';

let securityGroupList = angular.module('securityGroupList', [
        'ui.router',
        'ui.bootstrap', 'dx', 'ngSanitize', 'ui.sortable'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.accesscontrol.menuitemaccess.securitygrouplist', {
                url: '/securitygrouplist',
                abstract: false,
                template: '<securitygrouplist></securitygrouplist>'
            });
    })
    .directive('securitygrouplist', securityGroupListComponent)
    .factory('securityGroupListService', securityGroupListService.factory);

export default securityGroupList;