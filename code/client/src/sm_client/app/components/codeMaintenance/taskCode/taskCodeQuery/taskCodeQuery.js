// LINT_TAG E0C038AF7E5AD07F0E52E2105E1A9387DE31BC544B4121A9E632A6594927FE43
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import taskCodeQueryComponent from './taskCodeQuery.component';
import taskCodeQueryService from './taskCodeQuery.svc';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';

let taskCodeQuery = angular.module('taskCodeQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid', skillLevelFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.taskcode.taskcodequery', {
                url: '/taskcodequery',
                template: '<taskcodequery></taskcodequery>'
            });
    })
.directive('taskcodequery', taskCodeQueryComponent)
.factory('taskCodeQueryService', taskCodeQueryService.factory);

export default taskCodeQuery;