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
import WOStatusDomain from './wostatus.domain';

let wostatusModule = angular.module('wostatus', [
    'ui.router', 'ui.bootstrap', 'app.common'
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
    .factory('WOStatusService', WOStatusService.factory)
    .factory('WOStatusDomain', WOStatusDomain.factory);   //Captialization matters on the factory string name.

export default wostatusModule;
