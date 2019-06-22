// LINT_TAG 202ADC1354F69592A1B90EDD2D7BCE221299EB3FEDD8A94628AD90A2419491D1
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
