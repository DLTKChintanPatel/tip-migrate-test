// LINT_TAG 2941417827A5414B981EDF5F7E9E2C509C1F7342932A64C580230D2A10CB0340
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