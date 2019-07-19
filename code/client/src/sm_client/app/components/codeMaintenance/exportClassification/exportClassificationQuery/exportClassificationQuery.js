// LINT_TAG 1D0EA4410EF6930C9FD9FF6501177F48DB88D469E65C7B9CDB8936D6DA837A9E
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
                url:      '/exportclassificationquery',
                template: '<exportclassificationquery></exportclassificationquery>'
            });
    })
    .directive('exportclassificationquery', exportClassificationQueryComponent)
    .factory('exportClassificationQueryService', exportClassificationQueryService.factory);

export default exportClassificationQuery;