// LINT_TAG 992B357CC044BF4801941058A39D24E3184F5D5D63EBC6BCF46BDC403DE809E2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import chLetterTypeGeneralComponent from './chLetterTypeGeneral.component';
import chLetterTypeGeneralService from './chLetterTypeGeneral.svc';

let chLetterTypeGeneral = angular.module('chLetterTypeGeneral', [
	'ui.router','dx','ngSanitize','app.common',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.chlettertype.chlettertypegeneral', {
                url: '/chlettertypegeneral',
                template: '<chlettertypegeneral></chlettertypegeneral>'
            });
    })
.directive('chlettertypegeneral', chLetterTypeGeneralComponent)
.factory('chLetterTypeGeneralService', chLetterTypeGeneralService.factory);

export default chLetterTypeGeneral;