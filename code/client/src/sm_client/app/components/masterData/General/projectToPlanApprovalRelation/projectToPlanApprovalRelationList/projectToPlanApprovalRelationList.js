'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import projectToPlanApprovalRelationListComponent from './projectToPlanApprovalRelationList.component';
import ProjectToPlanApprovalRelationListService from './projectToPlanApprovalRelationList.svc';

let projectToPlanApprovalRelationList = angular.module('projectToPlanApprovalRelationList', [
    'ui.router',
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationlist', {
        url: '/projecttoplanapprovalrelationlist',
        template: '<projecttoplanapprovalrelationlist></projecttoplanapprovalrelationlist>'
    });
})
.directive('projecttoplanapprovalrelationlist', projectToPlanApprovalRelationListComponent)
.factory('projectToPlanApprovalRelationListService', ProjectToPlanApprovalRelationListService.factory)

export default projectToPlanApprovalRelationList;