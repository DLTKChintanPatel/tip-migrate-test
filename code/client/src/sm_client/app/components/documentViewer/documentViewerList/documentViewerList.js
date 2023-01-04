'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import TreeList from '../../treeList/treeList';
import documentViewerListComponent from './documentViewerList.component';
import documentViewerListService from './documentViewerList.svc';

let documentViewerList = angular.module('documentViewerList', [
	'ui.router','dx','ngSanitize','app.common', 'grid', 'treeList'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.documentviewer.documentviewerlist', {
                url: '/documentviewerlist',
                template: '<documentviewerlist></documentviewerlist>'
            });
    })
.directive('documentviewerlist', documentViewerListComponent)
.factory('documentViewerListService', documentViewerListService.factory);

export default documentViewerList;