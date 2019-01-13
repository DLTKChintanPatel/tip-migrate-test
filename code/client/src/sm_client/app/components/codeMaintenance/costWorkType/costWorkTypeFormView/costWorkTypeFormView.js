// LINT_TAG F4E61FA4C843BEB4350A4BD662FBCF04D1164853F996E7627A0711E5E347F3A5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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