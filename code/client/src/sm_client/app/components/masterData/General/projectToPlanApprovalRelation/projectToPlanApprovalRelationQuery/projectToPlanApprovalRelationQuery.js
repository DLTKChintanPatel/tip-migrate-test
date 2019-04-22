'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import projectToPlanApprovalRelationQueryComponent from './projectToPlanApprovalRelationQuery.component';
import ProjectToPlanApprovalRelationQueryService from './projectToPlanApprovalRelationQuery.svc';

let projectToPlanApprovalRelationQuery = angular.module('projectToPlanApprovalRelationQuery', [
    'ui.router',
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationquery', {
        url: '/projecttoplanapprovalrelationquery',
        template: '<projecttoplanapprovalrelationquery></projecttoplanapprovalrelationquery>'
    });
})
.directive('projecttoplanapprovalrelationquery', projectToPlanApprovalRelationQueryComponent)
.factory('projectToPlanApprovalRelationQueryService', ProjectToPlanApprovalRelationQueryService.factory)

export default projectToPlanApprovalRelationQuery;