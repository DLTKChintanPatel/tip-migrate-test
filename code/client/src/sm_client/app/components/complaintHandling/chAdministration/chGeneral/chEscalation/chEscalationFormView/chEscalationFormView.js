// LINT_TAG 110DC92893C18CB556EC1E64DD27B91D5E27CF37ED2F20A3014F7E1A31D0924E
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