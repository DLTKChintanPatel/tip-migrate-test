'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import wostatusComponent from './wostatus.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import WOStatusService from './wostatus.svc';
import Grid from '../grid/grid';

let wostatusModule = angular.module('wostatus', [
    'ui.router', 'ui.bootstrap', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.wostatus', {
                url: '/wostatus',
                template: '<wostatus></wostatus>'
            });
    })
    .directive('wostatus', wostatusComponent)
    .factory('WOStatusService', WOStatusService.factory);

export default wostatusModule;
