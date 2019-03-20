// LINT_TAG C1C7C6A64C6C27E69F932BB706967E6B72F6C045A7F0D663F972CC0AF0CE2C4D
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
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let dataSegmentDetail = angular.module('dataSegmentDetail', [
	'ui.router','dx','ngSanitize','app.common', 'grid', messageDialogBox.name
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