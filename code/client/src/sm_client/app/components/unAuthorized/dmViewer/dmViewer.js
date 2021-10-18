// LINT_TAG 2ABC5FBB920655A195ABCFC1DA6AFCD358586AC2A05570F027DF69873A1684E3
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import documentViewerComponent from '../../documentViewer/documentViewer.component';
import documentViewerDomain from '../../documentViewer/documentViewer.domain';
import documentViewerService from '../../documentViewer/documentViewer.svc';

import dmViewerQuery from './dmViewerQuery/dmViewerQuery';
import dmViewerList from './dmViewerList/dmViewerList';

let dmViewer = angular.module('app.unauthorizeddocumentviewer', [
    'ui.router',
    'ui.bootstrap',
    dmViewerQuery.name,
    dmViewerList.name
])
    .config(($stateProvider, $urlRouterProvider)=> {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state("app.unauthorizeddocumentviewer", {
                "abstract": true,
                "url":      '/unauthorizeddocumentviewer',
                "template": '<unauthorizeddocumentviewer></unauthorizeddocumentviewer>'
            });
    })
    .directive('unauthorizeddocumentviewer', documentViewerComponent)
    .factory('documentviewerdomain', documentViewerDomain.factory)
    .factory('documentviewerservice', documentViewerService.factory);

export default dmViewer;
