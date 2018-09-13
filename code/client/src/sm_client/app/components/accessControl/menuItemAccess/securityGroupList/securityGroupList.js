// LINT_TAG 5244760FC00BD6938C3DAC0622A63B9EFE623B5510CD462E6E185FA10D262009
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