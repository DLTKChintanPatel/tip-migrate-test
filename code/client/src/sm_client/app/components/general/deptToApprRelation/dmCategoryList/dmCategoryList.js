// LINT_TAG 444ABD380BE8DD4C1EFB75EB4C16A742DDF159F6D74AF5C535C13E22CCD696D8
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