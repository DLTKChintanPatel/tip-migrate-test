'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import serialNumberListComponent from './serialNumberList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let serialNumberListModule = angular.module('serialNumberList', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.serialnumberlist', {
                url: '/serialnumberlist',
                template: '<serialnumberlist></serialnumberlist>'
            });
    })
.directive('serialnumberlist', serialNumberListComponent);

export default serialNumberListModule;
