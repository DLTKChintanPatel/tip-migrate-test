// LINT_TAG 22F020049D1ECA72A06D50664028491BA35F1863AF6059B556D3DFDD86B880D8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chLetterTypeIntroductionComponent from './chLetterTypeIntroduction.component';
import chLetterTypeIntroductionService from './chLetterTypeIntroduction.svc';

let chLetterTypeIntroduction = angular.module('chLetterTypeIntroduction', [
	'ui.router','dx','ngSanitize','app.common',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chlettertype.chlettertypeintroduction', {
                url: '/chlettertypeintroduction',
                template: '<chlettertypeintroduction></chlettertypeintroduction>'
            });
    })
.directive('chlettertypeintroduction', chLetterTypeIntroductionComponent)
.factory('chLetterTypeIntroductionService', chLetterTypeIntroductionService.factory);

export default chLetterTypeIntroduction;