// LINT_TAG 54CA478A3238D454C1BB7D3873D97AB4220C74241600A5674A43DBA5DE4A07E8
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