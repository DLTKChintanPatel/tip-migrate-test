// LINT_TAG 2E6094A5AD0C0B75A94672261F0AFCB37202F12CFE42B5941F79E9739E4EFB87
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import departmentComponent from './department.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import departmentQuery from './departmentQuery/departmentQuery';
import departmentList from './departmentList/departmentList';
import departmentFormView from './departmentFormView/departmentFormView';
import departmentService from './department.svc';
import departmentDomain from './department.domain';

import 'angular-ui-sortable';

let department = angular.module('department', [
    'ui.router',
    'ui.bootstrap',
    departmentQuery.name,
    departmentList.name,
    departmentFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.department', {
                abstract: true,
                url: '/department',
                template: '<department></department>'
            });
    })
.directive('department', departmentComponent)
.factory('departmentDomain', departmentDomain.factory)
.factory('departmentService', departmentService.factory)
export default department;