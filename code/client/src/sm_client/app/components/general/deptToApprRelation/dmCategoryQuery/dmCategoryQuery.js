// LINT_TAG AD31F3DDCB2ECACF2BD9F1717EA6066E956A3AB8EA656D972E797B45C370F51D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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