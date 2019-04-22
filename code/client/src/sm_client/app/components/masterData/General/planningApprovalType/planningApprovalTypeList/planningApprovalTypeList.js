// LINT_TAG 82492F5168A5578295ABC278D8BC4E5F3145491B0544776D7B6D545DE59B167A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import planningApprovalTypeListComponent from './planningApprovalTypeList.component';
import planningApprovalTypeListService from './planningApprovalTypeList.svc';

let planningApprovalTypeList = angular.module('planningApprovalTypeList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
.config(($stateProvider, $urlRouterProvider)=>{
    $urlRouterProvider.otherwise('/');

    $stateProvider
        .state('app.planningapprovaltype.planningapprovaltypelist', {
            url: '/planningapprovaltypelist',
            template: '<planningapprovaltypelist></planningapprovaltypelist>'
        });
})
.directive('planningapprovaltypelist', planningApprovalTypeListComponent)
.factory('planningApprovalTypeListService', planningApprovalTypeListService.factory);

export default planningApprovalTypeList;