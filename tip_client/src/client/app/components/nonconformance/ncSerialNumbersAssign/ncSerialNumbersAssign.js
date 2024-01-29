'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncSerialNumbersAssignComponent from './ncSerialNumbersAssign.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let ncSerialNumbersAssignModule = angular.module('ncSerialNumbersAssign', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncserialnumbersassign', {
                url: '/ncserialnumbersassign',
                template: '<ncserialnumbersassign></ncserialnumbersassign>',
                params: { 
                    data :null 
                }
            });
    })
.directive('ncserialnumbersassign', ncSerialNumbersAssignComponent);

export default ncSerialNumbersAssignModule;

