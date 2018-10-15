// LINT_TAG 1B1AB31BCCF5EEA8493B96F5551C3C61F5CD82EDC2852E7E059210FBF1871BBD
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