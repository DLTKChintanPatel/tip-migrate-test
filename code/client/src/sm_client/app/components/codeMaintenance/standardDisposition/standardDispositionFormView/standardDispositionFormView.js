// LINT_TAG 83D19ED7A3C2E37FA9C4D1671C90464023B9A8A47BE0D2B0C5F07AAC251549FB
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