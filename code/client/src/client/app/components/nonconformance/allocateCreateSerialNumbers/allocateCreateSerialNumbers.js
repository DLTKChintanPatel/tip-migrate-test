'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import allocateCreateSerialNumbersComponent from './allocateCreateSerialNumbers.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let allocateCreateSerialNumbersModule = angular.module('allocateCreateSerialNumbers', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.allocatecreateserialnumbers', {
                url: '/allocatecreateserialnumbers',
                template: '<allocatecreateserialnumbers></allocatecreateserialnumbers>'
            });
    })
.directive('allocatecreateserialnumbers', allocateCreateSerialNumbersComponent);

export default allocateCreateSerialNumbersModule;
