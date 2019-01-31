// LINT_TAG 58326B8A26054E2D3E7C6C28C5F7C6B74B77BDCE4B250301AF689B51D108A0E6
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