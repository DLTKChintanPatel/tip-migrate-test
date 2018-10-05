// LINT_TAG 56E37800793DE199EDF3F7FC64C0C783C42D534600602268266D199D8A8B2000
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