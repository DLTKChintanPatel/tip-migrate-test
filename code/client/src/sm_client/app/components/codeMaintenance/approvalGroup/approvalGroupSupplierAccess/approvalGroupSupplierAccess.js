// LINT_TAG E36D513E8E4767739476C53285D6F540336B055D8C6F0F40DA321747853AF8E0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import approvalGroupSupplierAccessComponent from './approvalGroupSupplierAccess.component';
import approvalGroupSupplierAccessService from './approvalGroupSupplierAccess.svc';

let approvalGroupSupplierAccess = angular.module('approvalGroupSupplierAccess', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.approvalgroup.approvalgroupsupplieraccess', {
                "url":      '/approvalgroupsupplieraccess',
                "template": '<approvalgroupsupplieraccess></approvalgroupsupplieraccess>'
            });
    })
    .directive('approvalgroupsupplieraccess', approvalGroupSupplierAccessComponent)
    .factory('approvalGroupSupplierAccessService', approvalGroupSupplierAccessService.factory);

export default approvalGroupSupplierAccess;
