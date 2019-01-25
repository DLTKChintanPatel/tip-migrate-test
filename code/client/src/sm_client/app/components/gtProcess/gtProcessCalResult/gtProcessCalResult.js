// LINT_TAG 8F3FC8F62963E1AB1D9341DE9494AE6A457058AD52B79C9E351CF0A8D2D5F1B8
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import gtProcessCalResultComponent from './gtProcessCalResult.component';
import gtProcessCalResultService from './gtProcessCalResult.svc';

let gtProcessCalResult = angular.module('gtprocesscalresult', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesscalresult', {
                url: '/gtprocesscalresult',
                template: '<gtprocesscalresult></gtprocesscalresult>'
            });
    })
.directive('gtprocesscalresult', gtProcessCalResultComponent)
.factory('gtProcessCalResultService', gtProcessCalResultService.factory);

export default gtProcessCalResult;