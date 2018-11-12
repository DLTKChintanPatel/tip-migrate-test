// LINT_TAG 472D165776AB4DBF8E498BDD16CDFD5E3A8B287A036B2E10B9C3F49EAC6475D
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