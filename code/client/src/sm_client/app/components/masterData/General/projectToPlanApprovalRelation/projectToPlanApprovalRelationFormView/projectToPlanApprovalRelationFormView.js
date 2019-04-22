'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';

import projectToPlanApprovalRelationFormViewComponent from './projectToPlanApprovalRelationFormView.component';
import ProjectToPlanApprovalRelationFormViewService from './projectToPlanApprovalRelationFormView.svc';

let projectToPlanApprovalRelationFormView = angular.module('projectToPlanApprovalRelationFormView', [
    'ui.router',
    'ui.bootstrap'
])
.config(($stateProvider, $urlRouterProvider)=> {
    $urlRouterProvider.otherwise('/');
    $stateProvider.state('app.masterdata.projecttoplanapprovalrelation.projecttoplanapprovalrelationformview', {
        url: '/projecttoplanapprovalrelationformview',
        template: '<projecttoplanapprovalrelationformview></projecttoplanapprovalrelationformview>'
    });
})
.directive('projecttoplanapprovalrelationformview', projectToPlanApprovalRelationFormViewComponent)
.factory('projectToPlanApprovalRelationFormViewService', ProjectToPlanApprovalRelationFormViewService.factory)

export default projectToPlanApprovalRelationFormView;