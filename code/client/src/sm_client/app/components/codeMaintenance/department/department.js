// LINT_TAG 97B2720BB5075B2BB833C997F06EC01F6C2289327EE9674BC9936297B60AB966
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import departmentComponent from './department.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import departmentQuery from './departmentQuery/departmentQuery';
import departmentList from './departmentList/departmentList';
import departmentFormView from './departmentFormView/departmentFormView';
import departmentService from './department.svc';
import departmentDomain from './department.domain';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import 'angular-ui-sortable';

let department = angular.module('department', [
    'ui.router',
    'ui.bootstrap',
    departmentQuery.name,
    departmentList.name,
    departmentFormView.name,
    messageDialogBox.name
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