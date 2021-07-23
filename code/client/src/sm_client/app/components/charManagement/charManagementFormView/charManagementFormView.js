// LINT_TAG 6A6BB7102BC1C8B89516925CFA2EFFC4DCE0B7087B02D0BD1D87C12164B1FF4C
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
