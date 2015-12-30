'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncCreateComponent from './ncCreate.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import NCCreateService from './ncCreate.svc'

let ncCreateModule = angular.module('ncCreate', [
	'ui.router', 'ui.bootstrap', NCCreateService.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.nccreate', {
                url: '/nccreate',
                template: '<nccreate></nccreate>',
                params: {
                    ncCreateObj : null,
                    ncParam: null, //This is not a NonConformanceDTO. Instead, this is an NC parameter used to pull or create a new Nonconformance.
                    serialNumbers: []
                }
            });
    })
.directive('nccreate', ncCreateComponent);

export default ncCreateModule;

