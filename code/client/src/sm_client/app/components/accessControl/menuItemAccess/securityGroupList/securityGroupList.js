// LINT_TAG 7ECF1D34E7655E2C2731C3DE90DEBF1044C68D0268B7B61EAF50DB1864E0C31E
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