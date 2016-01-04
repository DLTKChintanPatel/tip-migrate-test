'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncCreateComponent from './ncCreate.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let ncCreateModule = angular.module('ncCreate', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nccreate', {
                params: { data: null, ncList: null, ncSerial:null },
                template: '<nccreate></nccreate>',
                url: '/nccreate'
            });
    })
.directive('nccreate', ncCreateComponent);

export default ncCreateModule;

