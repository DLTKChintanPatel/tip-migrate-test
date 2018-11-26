// LINT_TAG 930FFEB90058F35B7CE53441B0EE3188650E540F02A7885FBB610E026D4A4B6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import intervalTypeFormViewComponent from './intervalTypeFormView.component';
import intervalTypeFormViewService from './intervalTypeFormView.svc';

let intervalTypeFormView = angular.module('intervalTypeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.intervaltype.intervaltypeformview', {
                url: '/intervaltypeformview',
                template: '<intervaltypeformview></intervaltypeformview>'
            });
    })
.directive('intervaltypeformview', intervalTypeFormViewComponent)
.factory('intervalTypeFormViewService', intervalTypeFormViewService.factory);

export default intervalTypeFormView;
