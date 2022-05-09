// LINT_TAG E337E2B684A311C4486CA312872DB351AAA740CFC031AAF0E613CB881BBD260C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import criteriaStatusQueryComponent from './criteriaStatusQuery.component';
import criteriaStatusQueryService from './criteriaStatusQuery.svc';

let criteriaStatusQuery = angular.module('criteriaStatusQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.criteriastatus.criteriastatusquery', {
                url: '/criteriastatusquery',
                template: '<criteriastatusquery></criteriastatusquery>'
            });
    })
.directive('criteriastatusquery', criteriaStatusQueryComponent)
.factory('criteriaStatusQueryService', criteriaStatusQueryService.factory);

export default criteriaStatusQuery;