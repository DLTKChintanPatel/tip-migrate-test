// LINT_TAG 8CD4D668B28F3DFE296D7EEF2101BFE9BF3A385DE95316A1D2974DBCF5B28C54
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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