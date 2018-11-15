// LINT_TAG F6EB4B7C32D412536CE59FB3C3EA3853C8FC16DE69301C688C27FEA01450C253
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmCategoryQueryComponent from './dmCategoryQuery.component';
import dmCategoryQueryService from './dmCategoryQuery.svc';

let dmCategoryQuery = angular.module('dmCategoryQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmcategory.dmcategoryquery', {
                url: '/dmcategoryquery',
                template: '<dmcategoryquery></dmcategoryquery>'
            });
    })
.directive('dmcategoryquery', dmCategoryQueryComponent)
.factory('dmCategoryQueryService', dmCategoryQueryService.factory);

export default dmCategoryQuery;