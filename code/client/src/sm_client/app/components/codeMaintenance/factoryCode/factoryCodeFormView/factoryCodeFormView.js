// LINT_TAG 6FFDA0B221BC2EBA0F96F3D42C173AED698EAE40C4FA93FC44A9B9B179D7B5D6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import factoryCodeFormViewComponent from './factoryCodeFormView.component';
import factoryCodeFormViewService from './factoryCodeFormView.svc';

let factoryCodeFormView = angular.module('factoryCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.factorycode.factorycodeformview', {
                url: '/factorycodeformview',
                template: '<factorycodeformview></factorycodeformview>'
            });
    })
.directive('factorycodeformview', factoryCodeFormViewComponent)
.factory('factoryCodeFormViewService', factoryCodeFormViewService.factory);

export default factoryCodeFormView;
