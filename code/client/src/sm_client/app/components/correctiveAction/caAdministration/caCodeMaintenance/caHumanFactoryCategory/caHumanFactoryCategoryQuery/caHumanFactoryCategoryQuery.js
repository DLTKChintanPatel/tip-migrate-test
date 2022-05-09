// LINT_TAG DC565C699DB91EB9C3A2FE71C635E3D22B22A45F27491B35D499518B072301F9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import caHumanFactoryCategoryQueryComponent from './caHumanFactoryCategoryQuery.component';
import caHumanFactoryCategoryQueryService from './caHumanFactoryCategoryQuery.svc';

let caHumanFactoryCategoryQuery = angular.module('caHumanFactoryCategoryQuery', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.cahumanfactorycategory.cahumanfactorycategoryquery', {
                url: '/cahumanfactorycategoryquery',
                template: '<cahumanfactorycategoryquery></cahumanfactorycategoryquery>'
            });
    })
.directive('cahumanfactorycategoryquery', caHumanFactoryCategoryQueryComponent)
.factory('caHumanFactoryCategoryQueryService', caHumanFactoryCategoryQueryService.factory);

export default caHumanFactoryCategoryQuery;