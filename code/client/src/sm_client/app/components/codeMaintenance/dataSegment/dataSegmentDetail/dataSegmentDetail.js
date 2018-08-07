// LINT_TAG 10D3D50FD683914ACE1F566B21F86AC51FD98499BE75FF389266F32D3437BD01
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import dataSegmentDetailComponent from './dataSegmentDetail.component';
import dataSegmentDetailService from './dataSegmentDetail.svc';

let dataSegmentDetail = angular.module('dataSegmentDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.datasegment.datasegmentdetail', {
                url: '/datasegmentdetail',
                template: '<datasegmentdetail></datasegmentdetail>'
            });
    })
.directive('datasegmentdetail', dataSegmentDetailComponent)
.factory('dataSegmentDetailService', dataSegmentDetailService.factory);

export default dataSegmentDetail;