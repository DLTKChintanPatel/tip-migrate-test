// LINT_TAG 5365B4A71F4ACB380FDCA60E1BD7131555FEAB370EFD6921264736F55484FDD9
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