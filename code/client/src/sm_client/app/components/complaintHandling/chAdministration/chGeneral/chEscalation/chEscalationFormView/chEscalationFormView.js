// LINT_TAG 29BC0844F0734B4A7E579D64D43789733165378CAB0BACE6D9D2556B6737C8B9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chEscalationFormViewComponent from './chEscalationFormView.component';
import chEscalationFormViewService from './chEscalationFormView.svc';

let chEscalationFormView = angular.module('chEscalationFormView', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chescalation.chescalationformview', {
                url: '/chescalationformview',
                template: '<chescalationformview></chescalationformview>'
            });
    })
.directive('chescalationformview', chEscalationFormViewComponent)
.factory('chEscalationFormViewService', chEscalationFormViewService.factory);

export default chEscalationFormView;