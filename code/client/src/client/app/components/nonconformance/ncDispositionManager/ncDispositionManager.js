'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncDispositionManagerComponent from './ncDispositionManager.component';
import NCDispositionManagerService from './ncDispositionManager.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let ncDispositionManagerModule = angular.module('ncDispositionManager', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncdispositionmanager', {
                url: '/ncdispositionmanager',
                template: '<ncdispositionmanager></ncdispositionmanager>',
                params: { 
                    nonconformanceListDto: null,
                    ncData: null,
                    linkFromIP: false,                    
                    ipStateData: null,
                    fromState: null,
                    readOnly: false                 
                }                
            });
    })
.directive('ncdispositionmanager', ncDispositionManagerComponent)
.factory('NCDispositionManagerService', NCDispositionManagerService.factory);

export default ncDispositionManagerModule;
