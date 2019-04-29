// LINT_TAG 1BC1D6DB9C1118283B45017CA1B304AB8671BBC8C8027F355572BEBE83AC30D7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let fracasDetail = angular.module('fracasdetail', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fracas.fracasdetail', {
                url: '/fracasdetail',
                template: '<fracasdetail></fracasdetail>'
            });
    })
.directive('fracasdetail', fracasDetailComponent)
.factory('fracasDetailService', fracasDetailService.factory);

export default fracasDetail;