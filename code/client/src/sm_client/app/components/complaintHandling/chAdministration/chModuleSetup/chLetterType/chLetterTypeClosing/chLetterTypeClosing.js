// LINT_TAG E0CE175DB0209DED347E1788E02663BE984D331FAA50216C26B2742043841554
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