// LINT_TAG 8F12E9F0D3321C933B07243BA825D5F44D606CBA9702F360AD3B6DEB3E2AF925
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import fracasDetailComponent from './fracasDetail.component';
import fracasDetailService from './fracasDetail.svc';

let fracasDetail = angular.module('fracasdetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fracas.fracasdetail', {
                "url":      '/fracasdetail',
                "template": '<fracasdetail></fracasdetail>'
            });
    })
    .directive('fracasdetail', fracasDetailComponent)
    .factory('fracasDetailService', fracasDetailService.factory);

export default fracasDetail;