// LINT_TAG 56EABF664293E4293FD56002FBA35D2C9D6ECF474287376D29CDE150E6080756
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import dataSegmentDetailComponent from './dataSegmentDetail.component';
import dataSegmentDetailService from './dataSegmentDetail.svc';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let dataSegmentDetail = angular.module('dataSegmentDetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid', messageDialogBox.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.datasegment.datasegmentdetail', {
                "url":    '/datasegmentdetail',
                "params": {
                    "redirectToState": null,
                    "initNew":         null
                },
                "template": '<datasegmentdetail></datasegmentdetail>'
            });
    })
    .directive('datasegmentdetail', dataSegmentDetailComponent)
    .factory('dataSegmentDetailService', dataSegmentDetailService.factory);

export default dataSegmentDetail;