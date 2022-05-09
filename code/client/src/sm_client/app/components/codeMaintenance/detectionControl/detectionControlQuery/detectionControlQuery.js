// LINT_TAG 3C021E95E497ECD069A536B3F0FF69DE8B75027528312E9384E3BF32B8D03F49
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import detectionControlQueryComponent from './detectionControlQuery.component';
import detectionControlQueryService from './detectionControlQuery.svc';

let detectionControlQuery = angular.module('detectionControlQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.detectioncontrol.detectioncontrolquery', {
                "url":      '/detectioncontrolquery',
                "template": '<detectioncontrolquery></detectioncontrolquery>'
            });
    })
    .directive('detectioncontrolquery', detectionControlQueryComponent)
    .factory('detectionControlQueryService', detectionControlQueryService.factory);

export default detectionControlQuery;