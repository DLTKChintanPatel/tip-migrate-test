// LINT_TAG 13316875F457AAA27599D39F0369D49BBA4B08ACCFAA839C8A2537155461AECE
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