// LINT_TAG 79D68130A870A153BE4909E53C5DA3121D312CCA1B5E9D39B2E487323AF127A3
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