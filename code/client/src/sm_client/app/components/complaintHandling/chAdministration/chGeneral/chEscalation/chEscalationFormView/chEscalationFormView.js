// LINT_TAG 51391EB2F5568AC6C1B300A5B4444DA3FDBD19E85E184B82E06A460DC7112CD2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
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