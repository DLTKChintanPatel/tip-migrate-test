// LINT_TAG 7C47AB3CD394CB5E236BFDCD9FD6EDE7135B76B13B069FD683B0264060F243C2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import charManagementFormViewComponent from './charManagementFormView.component';
import charManagementFormViewService from './charManagementFormView.svc';

let charManagementFormView = angular.module('charManagementFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.charmanagement.charmanagementformview', {
                "url":      '/charmanagementformview',
                "template": '<charmanagementformview></charmanagementformview>'
            });
    })
    .directive('charmanagementformview', charManagementFormViewComponent)
    .factory('charManagementFormViewService', charManagementFormViewService.factory);

export default charManagementFormView;
