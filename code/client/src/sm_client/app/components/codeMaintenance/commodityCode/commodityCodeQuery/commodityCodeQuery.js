// LINT_TAG 90A87084D3757B16D935C1B32A84007376A2E56DF1D469196D45CD71EAE8E583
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
