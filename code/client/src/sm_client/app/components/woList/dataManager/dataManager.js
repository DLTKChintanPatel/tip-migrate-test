'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dataManagerComponent from './dataManager.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dataManagerService from './dataManager.svc';
import Grid from '../../grid/grid';
// import domain from './dataManager.domain';

let dataManagerModule = angular.module('dataManager', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid', 'dx','ui.bootstrap',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider
            .state('app.wolist.dataManager', {
                url: '/dataManager',
                // parent: 'app.wolist',
                template: '<datamanager></datamanager>'
            });
    })
    .directive('datamanager', dataManagerComponent)
    .factory('DataManagerService', dataManagerService.factory);

export default dataManagerModule;
