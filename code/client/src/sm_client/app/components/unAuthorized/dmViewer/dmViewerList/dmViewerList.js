// LINT_TAG 4024FD4F4B7D5DC830B8727E0A3A73A5CF698146F3C4C444C44FD493E14B5DF7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as dx from 'devextreme/dist/js/dx.all';

import documentViewerListComponent from '../../../documentViewer/documentViewerList/documentViewerList.component';
import documentViewerListService from '../../../documentViewer/documentViewerList/documentViewerList.svc';

let dmViewerList = angular.module('unauthorizeddocumentviewerlist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', 'treeList'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.unauthorizeddocumentviewer.unauthorizeddocumentviewerlist', {
                "url":      '/unauthorizeddocumentviewerlist',
                "template": '<unauthorizeddocumentviewerlist></unauthorizeddocumentviewerlist>'
            });
    })
    .directive('unauthorizeddocumentviewerlist', documentViewerListComponent)
    .factory('documentViewerListService', documentViewerListService.factory);

export default dmViewerList;
