// LINT_TAG BC5FD7B67C1A61393B669A2F819C2BF7DFFEE82EC1220B8817EBCCDFF342226D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import riPriorityByProjectFormViewComponent from './riPriorityByProjectFormView.component';
import riPriorityByProjectFormViewService from './riPriorityByProjectFormView.svc';

let riPriorityByProjectFormView = angular.module('riPriorityByProjectFormView', [
	'ui.router','dx','ngSanitize','app.common'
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