'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncSerialNumberListComponent from './ncSerialNumberList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ncSerialNumberListModule = angular.module('ncSerialNumberList', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncserialnumberlist', {
                url: '/ncserialnumberlist',
                template: '<ncserialnumberlist></ncserialnumberlist>'
            });
    })
.directive('ncserialnumberlist', ncSerialNumberListComponent);

export default ncSerialNumberListModule;

