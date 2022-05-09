// LINT_TAG 6BE88BAFF1DB926E4D3BEF074E6441B2D08E9AA1D8B1D46E16F393A01C607744
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sampleAdjustListComponent from './sampleAdjustList.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sampleAdjustListService from './sampleAdjustList.svc';

import 'angular-ui-sortable';
let sampleAdjustList = angular.module('sampleAdjustList', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sampleadjust.sampleadjustlist', {
                "abstract": false,
                "url":      '/sampleadjustlist',
                "template": '<sampleadjustlist></sampleadjustlist>'
            });
    })
    .directive('sampleadjustlist', sampleAdjustListComponent)
    .factory('sampleAdjustListService', sampleAdjustListService.factory);
export default sampleAdjustList;