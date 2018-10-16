// LINT_TAG ADAD933D8ECCBCB5B99DB784164B0906E36667C5DD69744750B915D8EC26B6A4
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