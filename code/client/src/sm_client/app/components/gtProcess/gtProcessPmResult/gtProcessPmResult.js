// LINT_TAG 2C100AE142A5D5261DD9EB9AF02971A3264BB9408895AEAD9CA2F6F942F3EEE9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import gtProcessPmResultComponent from './gtProcessPmResult.component';
import gtProcessPmResultService from './gtProcessPmResult.svc';

let gtProcessPmResult = angular.module('gtprocesspmresult', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.gtprocess.gtprocesspmresult', {
                url: '/gtprocesspmresult',
                template: '<gtprocesspmresult></gtprocesspmresult>'
            });
    })
.directive('gtprocesspmresult', gtProcessPmResultComponent)
.factory('gtProcessPmResultService', gtProcessPmResultService.factory);

export default gtProcessPmResult;