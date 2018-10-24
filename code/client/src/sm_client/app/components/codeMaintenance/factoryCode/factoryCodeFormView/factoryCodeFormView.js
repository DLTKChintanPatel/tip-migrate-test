// LINT_TAG DD9179441D083B2ABB721C7BC1E32329E7EFFEAF22AC22E8A438FC39591CD882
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
