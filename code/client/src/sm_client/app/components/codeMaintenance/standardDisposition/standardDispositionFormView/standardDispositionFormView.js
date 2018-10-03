// LINT_TAG 18D9FE82ECDF4D3CE24AD3B2E7499927CA6C00F1E4795B38A1D6C62997B501D9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import standardDispositionFormViewComponent from './standardDispositionFormView.component';
import standardDispositionFormViewService from './standardDispositionFormView.svc';

let standardDispositionFormView = angular.module('standarddispositionFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.standarddisposition.standarddispositionformview', {
                url: '/standarddispositionformview',
                template: '<standarddispositionformview></standarddispositionformview>'
            });
    })
.directive('standarddispositionformview', standardDispositionFormViewComponent)
.factory('standardDispositionFormViewService', standardDispositionFormViewService.factory);

export default standardDispositionFormView;