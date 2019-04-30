// LINT_TAG 96357794EAAF7A66CC16EBA9B57D7F353A9478F682232298726975A2D946F1A0
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import fracasListComponent from './fracasList.component';
import fracasListService from './fracasList.svc';

let fracasList = angular.module('fracasList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fracas.fracaslist', {
                url: '/fracaslist',
                template: '<fracaslist></fracaslist>'
            });
    })
.directive('fracaslist', fracasListComponent)
.factory('fracasListService', fracasListService.factory);

export default fracasList;