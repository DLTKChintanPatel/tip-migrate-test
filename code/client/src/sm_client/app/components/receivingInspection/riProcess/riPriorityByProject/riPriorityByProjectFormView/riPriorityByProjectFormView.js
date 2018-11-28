// LINT_TAG E76B03244DD201F000B0B3ED12046F32D5D41F62A2CF1E3D8537AABBA30246DE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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