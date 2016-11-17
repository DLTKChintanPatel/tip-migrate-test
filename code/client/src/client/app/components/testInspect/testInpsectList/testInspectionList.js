'use strict';

import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import testInspectListComponent from './testInspectList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import testInspectListService from './testInspectList.svc';

let testInspectListModule = angular.module('testInspectList', ['ui.router', 'ui.bootstrap', 'app.common'])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.testinspect.testinspectlist', {
                url: '/testinspectlist',
                template: '<testinspectlist></testinspectlist>'
            });
    })
    .directive('testinspectlist', testInspectListComponent)
    .factory('TestInspectListService', TestInspectListService.factory);