// LINT_TAG C0E52685C98CDB2DADFC0EC6D7ED69B0938DD7161692BFD0C3E5E7B50DD3064C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPriorityByProjectFormViewComponent from './riPriorityByProjectFormView.component';
import riPriorityByProjectFormViewService from './riPriorityByProjectFormView.svc';
import projectFindForm from '../../../../common/projectFindForm/projectFindForm';

let riPriorityByProjectFormView = angular.module('riPriorityByProjectFormView', [
    'ui.router','dx','ngSanitize','app.common',
    projectFindForm.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.riprioritybyproject.riprioritybyprojectformview', {
                url: '/riprioritybyprojectformview',
                template: '<riprioritybyprojectformview></riprioritybyprojectformview>'
            });
    })
.directive('riprioritybyprojectformview', riPriorityByProjectFormViewComponent)
.factory('riPriorityByProjectFormViewService', riPriorityByProjectFormViewService.factory);

export default riPriorityByProjectFormView;