// LINT_TAG EA474A9692E7FDFD65E1AAB89B8E495EA720F18710EB711FA59883DA85FE432E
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