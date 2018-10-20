// LINT_TAG 8A56180EE594DA0353BF9CADB60B2A6F9B9FE53A0A642E2B5F0D6BD2E0D721E7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import commodityCodeQueryComponent from './commodityCodeQuery.component';
import commodityCodeQueryService from './commodityCodeQuery.svc';
import loginIdFindForm from '../../../common/loginIdFindForm/loginIdFindForm';

let commodityCodeQuery = angular.module('commodityCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid',
    loginIdFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.commoditycode.commoditycodequery', {
                url: '/commoditycodequery',
                template: '<commoditycodequery></commoditycodequery>'
            });
    })
.directive('commoditycodequery', commodityCodeQueryComponent)
.factory('commodityCodeQueryService', commodityCodeQueryService.factory);

export default commodityCodeQuery;
