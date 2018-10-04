// LINT_TAG 7750F062EAB3DA53D35FA16D9AA982F6360192CB64B953EAF29A1455B73E40DD
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import departmentListComponent from './departmentList.component';
import departmentListService from './departmentList.svc';

let departmentList = angular.module('departmentList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.department.departmentlist', {
                url: '/departmentlist',
                template: '<departmentlist></departmentlist>'
            });
    })
.directive('departmentlist', departmentListComponent)
.factory('departmentListService', departmentListService.factory);

export default departmentList;