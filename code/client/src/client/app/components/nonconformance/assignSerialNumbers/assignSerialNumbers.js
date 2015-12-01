'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import assignSerialNumbersComponent from './assignSerialNumbers.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let assignSerialNumbersModule = angular.module('assignSerialNumbers', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('nonconformance.assignserialnumbers', {
                url: '/assignserialnumbers',
                template: '<assignserialnumbers></assignserialnumbers>'
            });
    })
.directive('assignserialnumbers', assignSerialNumbersComponent);

export default assignSerialNumbersModule;
