// LINT_TAG 3DC0CEBC61D0CB8D44646ADED5F41CCA7BDDF3A9EF4C94D15592CB37D0B69B4A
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