// LINT_TAG FA9AE3CDD432B92EAA795B8DA2722C64D46C8224BDC049FCA467D0C6EF8C324B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import taskCodeFormViewComponent from './taskCodeFormView.component';
import taskCodeFormViewService from './taskCodeFormView.svc';
import skillLevelFindForm from '../../../common/skillLevelFindForm/skillLevelFindForm';

let taskCodeFormView = angular.module('taskcodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid', skillLevelFindForm.name,
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.taskcode.taskcodeformview', {
                url: '/taskcodeformview',
                template: '<taskcodeformview></taskcodeformview>',
                params: {
                    'createData': false
                }
            });
    })
.directive('taskcodeformview', taskCodeFormViewComponent)
.factory('taskCodeFormViewService', taskCodeFormViewService.factory);

export default taskCodeFormView;