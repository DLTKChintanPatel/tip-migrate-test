// LINT_TAG 43B2CA788B3F67FBAB04D5B61614030D99DAB7935BD1FC363ADC2B4C1402A4D7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import gtProcessIdentComponent from './gtProcessIdent.component';
import gtProcessIdentService from './gtProcessIdent.svc';

let gtProcessIdent = angular.module('gtprocessident', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocessident', {
                url: '/gtprocessident',
                template: '<gtprocessident></gtprocessident>'
            });
    })
.directive('gtprocessident', gtProcessIdentComponent)
.factory('gtProcessIdentService', gtProcessIdentService.factory);

export default gtProcessIdent;