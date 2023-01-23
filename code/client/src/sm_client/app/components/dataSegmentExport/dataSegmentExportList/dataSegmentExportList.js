// LINT_TAG 9DD68B090FC40C43A6FED1D2A0CAB0B8E41AAE6F6E3DD63FF429B3034FBDEE93
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import dataSegmentExportListComponent from './dataSegmentExportList.component';
import dataSegmentExportListService from './dataSegmentExportList.svc';

let dataSegmentExportList = angular.module('dataSegmentExportList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.datasegmentexport.datasegmentexportlist', {
                "url":      '/datasegmentexportlist',
                "template": '<datasegmentexportlist></datasegmentexportlist>'
            });
    })
    .directive('datasegmentexportlist', dataSegmentExportListComponent)
    .factory('dataSegmentExportListService', dataSegmentExportListService.factory);

export default dataSegmentExportList;