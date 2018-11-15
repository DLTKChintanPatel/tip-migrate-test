// LINT_TAG E30FB1140B0B66AE4BF7B08F7CBD42A2A7BBAF3B35621588214BDF4523ED5C35
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmCategoryListComponent from './dmCategoryList.component';
import dmCategoryListService from './dmCategoryList.svc';

let dmCategoryList = angular.module('dmCategoryList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmcategory.dmcategorylist', {
                url: '/dmcategorylist',
                template: '<dmcategorylist></dmcategorylist>'
            });
    })
.directive('dmcategorylist', dmCategoryListComponent)
.factory('dmCategoryListService', dmCategoryListService.factory);

export default dmCategoryList;