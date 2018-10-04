// LINT_TAG DE5F61485C8558EE6BE1F35CF4BB70888AE8061E3C9CCFBB409076936372A0FD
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