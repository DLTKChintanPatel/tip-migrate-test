'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncSerialNumbersAllocateCreateComponent from './ncSerialNumbersAllocateCreate.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ncSerialNumbersAllocateCreateModule = angular.module('ncSerialNumbersAllocateCreate', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncserialnumbersallocatecreate', {
                url: '/ncserialnumbersallocatecreate',
                template: '<ncserialnumbersallocatecreate></ncserialnumbersallocatecreate>'
            });
    })
.directive('ncserialnumbersallocatecreate', ncSerialNumbersAllocateCreateComponent);

export default ncSerialNumbersAllocateCreateModule;

