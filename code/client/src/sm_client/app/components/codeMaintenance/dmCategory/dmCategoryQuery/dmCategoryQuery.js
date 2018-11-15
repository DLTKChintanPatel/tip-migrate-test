// LINT_TAG 673A6DF154AB1E59C19A9735A18473CB9B644740797DA76480F3AEBD3362A38E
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