// LINT_TAG A6E0EEB7284F8D1E849EB2BE42BA9EB80F5A7B5E9A489F6F679521F7625117EE
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import exportClassificationQueryComponent from './exportClassificationQuery.component';
import exportClassificationQueryService from './exportClassificationQuery.svc';

let exportClassificationQuery = angular.module('exportClassificationQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.exportclassification.exportclassificationquery', {
                "url":      '/exportclassificationquery',
                "template": '<exportclassificationquery></exportclassificationquery>'
            });
    })
    .directive('exportclassificationquery', exportClassificationQueryComponent)
    .factory('exportClassificationQueryService', exportClassificationQueryService.factory);

export default exportClassificationQuery;