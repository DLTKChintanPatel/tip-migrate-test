// LINT_TAG E9E5F65F2E3994E17968CE3B52BB941D33B8E9AD637C88333FF07CBBB65B15F4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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