// LINT_TAG 5F1CF8FBA3D1D23F13818753BA3E1E1265FEF2399E20A593914FF4A4831E7374
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import dataSegmentListComponent from './dataSegmentList.component';
import dataSegmentListService from './dataSegmentList.svc';

let dataSegmentList = angular.module('dataSegmentList', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.datasegment.datasegmentlist', {
                url: '/datasegmentlist',
                template: '<datasegmentlist></datasegmentlist>'
            });
    })
.directive('datasegmentlist', dataSegmentListComponent)
.factory('dataSegmentListService', dataSegmentListService.factory);

export default dataSegmentList;