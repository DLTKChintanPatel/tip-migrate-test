// LINT_TAG BC8D5762AF7AF342CD87F0FC15A84532019A3AF29FB27E20A378EA87701D58C4
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import securityGroupListComponent from './securityGroupList.component';
import securityGroupListService from './securityGroupList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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