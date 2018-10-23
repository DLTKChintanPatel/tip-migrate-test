// LINT_TAG F9C45C6D03CE344D215B2B0671084302331E7100B4560715004FAB9C0D453802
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
