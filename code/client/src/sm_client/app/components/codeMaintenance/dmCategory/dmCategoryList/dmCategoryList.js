// LINT_TAG 5A4A61A6B9A69745A12F4A6F60E68F6352D66380CD50BD6CC52DB60444734338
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