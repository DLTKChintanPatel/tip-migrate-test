// LINT_TAG DC565C699DB91EB9C3A2FE71C635E3D22B22A45F27491B35D499518B072301F9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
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