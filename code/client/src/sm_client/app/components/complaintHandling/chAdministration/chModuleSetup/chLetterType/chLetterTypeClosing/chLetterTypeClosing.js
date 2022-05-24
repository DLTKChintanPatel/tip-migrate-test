// LINT_TAG B7B952CC22574F913918A47192AA3CB85466404092027A87443BED41A2E476ED
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import chLetterTypeClosingComponent from './chLetterTypeClosing.component';
import chLetterTypeClosingService from './chLetterTypeClosing.svc';

let chLetterTypeClosing = angular.module('chLetterTypeClosing', [
	'ui.router','dx','ngSanitize','app.common',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chlettertype.chlettertypeclosing', {
                url: '/chlettertypeclosing',
                template: '<chlettertypeclosing></chlettertypeclosing>'
            });
    })
.directive('chlettertypeclosing', chLetterTypeClosingComponent)
.factory('chLetterTypeClosingService', chLetterTypeClosingService.factory);

export default chLetterTypeClosing;