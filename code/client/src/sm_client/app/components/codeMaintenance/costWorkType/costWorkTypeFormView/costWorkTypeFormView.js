// LINT_TAG 8CC6238905DCFC5FA2319E9079FC6B1A94BAB8BCEAA54EA922704BD18D9167D6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import costWorkTypeFormViewComponent from './costWorkTypeFormView.component';
import costWorkTypeFormViewService from './costWorkTypeFormView.svc';

let costWorkTypeFormView = angular.module('costWorkTypeFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.costworktype.costworktypeformview', {
                url: '/costworktypeformview',
                template: '<costworktypeformview></costworktypeformview>'
            });
    })
.directive('costworktypeformview', costWorkTypeFormViewComponent)
.factory('costWorkTypeFormViewService', costWorkTypeFormViewService.factory);

export default costWorkTypeFormView;