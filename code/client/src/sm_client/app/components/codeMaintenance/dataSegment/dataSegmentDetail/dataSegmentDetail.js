// LINT_TAG 5BD14D61D79A0A20A9A9D0B9626579813FBA8C2E52A605C0D93FF9B71FB06612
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
                params: {
                    redirectToState: null
                },
                template: '<datasegmentdetail></datasegmentdetail>'
            });
    })
.directive('datasegmentdetail', dataSegmentDetailComponent)
.factory('dataSegmentDetailService', dataSegmentDetailService.factory);

export default dataSegmentDetail;