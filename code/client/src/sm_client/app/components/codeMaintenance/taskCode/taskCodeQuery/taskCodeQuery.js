// LINT_TAG CB5809BD5795977DBD10F2837FED2E97171557F42DCDE51A13BDF6A1F716673B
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