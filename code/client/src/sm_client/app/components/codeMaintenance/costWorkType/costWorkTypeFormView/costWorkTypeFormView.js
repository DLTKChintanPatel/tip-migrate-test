// LINT_TAG 9AD87E151E0BE135B958298C53EAC809BBBE1CDD548F91A30ED6F90AE7124A7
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