// LINT_TAG DDF55CEDE409E3C760B82107BF5D52D9D76B17E5C2CFD50C94F320BF79DE6698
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
