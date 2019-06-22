'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import documentViewerQueryComponent from './documentViewerQuery.component';
import documentViewerQueryService from './documentViewerQuery.svc';

let documentViewerQuery = angular.module('documentViewerQuery', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentviewer.documentviewerquery', {
                url: '/documentviewerquery',
                template: '<documentviewerquery></documentviewerquery>'
            });
    })
.directive('documentviewerquery', documentViewerQueryComponent)
.factory('documentViewerQueryService', documentViewerQueryService.factory);

export default documentViewerQuery;