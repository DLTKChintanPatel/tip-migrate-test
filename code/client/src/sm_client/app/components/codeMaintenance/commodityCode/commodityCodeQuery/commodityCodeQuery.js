// LINT_TAG 234D3FC7B5B2E5689BF402CDF1C46F7CEA231A40A25D5071AD5261ED6148781B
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
