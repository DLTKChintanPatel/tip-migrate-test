// LINT_TAG 2CBE42D74A4D5DB038F59CC76F513DDD66C555DD480D352140FF1392C2353DD4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import costWorkTypeListComponent from './costWorkTypeList.component';
import costWorkTypeListService from './costWorkTypeList.svc';

let costWorkTypeList = angular.module('costWorkTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.costworktype.costworktypelist', {
                url: '/costworktypelist',
                template: '<costworktypelist></costworktypelist>'
            });
    })
.directive('costworktypelist', costWorkTypeListComponent)
.factory('costWorkTypeListService', costWorkTypeListService.factory);

export default costWorkTypeList;