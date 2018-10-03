// LINT_TAG AB7ABE5C7083FFFCF4E132FC73256FEAEF0BDFE153C20513F5E68E61A537838F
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