// LINT_TAG 784609CB3E9E78E592DABB69127E3D6EAC5101FE8F7DD9D4049D406E7F7C2829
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