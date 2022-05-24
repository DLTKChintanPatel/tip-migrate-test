'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import documentViewerComponent from './documentViewer.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import documentViewerService from './documentViewer.svc';
import documentViewerQuery from './documentViewerQuery/documentViewerQuery';
import documentViewerList from './documentViewerList/documentViewerList';
import documentViewerDomain from './documentViewer.domain';

import 'angular-ui-sortable';

let documentViewer = angular.module('app.documentviewer', [
    'ui.router',
    'ui.bootstrap',
    documentViewerQuery.name,
    documentViewerList.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentviewer', {
                abstract: true,
                url: '/documentviewer',
                template: '<documentviewer></documentviewer>'
            });
    })
.directive('documentviewer', documentViewerComponent)
.factory('documentviewerdomain', documentViewerDomain.factory)
.factory('documentviewerservice', documentViewerService.factory);
export default documentViewer;