// LINT_TAG 82492F5168A5578295ABC278D8BC4E5F3145491B0544776D7B6D545DE59B167A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import programToPlanApprovalRelationListComponent from './programToPlanApprovalRelationList.component';
import programToPlanApprovalRelationListService from './programToPlanApprovalRelationList.svc';

let programToPlanApprovalRelationList = angular.module('programToPlanApprovalRelationList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.programtoplanapprovalrelation.programtoplanapprovalrelationlist', {
                url: '/programtoplanapprovalrelationlist',
                template: '<programtoplanapprovalrelationlist></programtoplanapprovalrelationlist>'
            });
    })
.directive('programtoplanapprovalrelationlist', programToPlanApprovalRelationListComponent)
.factory('programToPlanApprovalRelationListService', programToPlanApprovalRelationListService.factory);

export default programToPlanApprovalRelationList;