// LINT_TAG A19CAFF96AA636E144D27D7BDC2334A24920AAE75B7E03E510E3AFA5B83562EB
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dataSegmentComponent from './dataSegment.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import dataSegmentService from './dataSegment.svc';
import dataSegmentQuery from './dataSegmentQuery/dataSegmentQuery';
import dataSegmentList from './dataSegmentList/dataSegmentList';
import dataSegmentDetail from './dataSegmentDetail/dataSegmentDetail';
/// import auditResult from './auditResult/auditResult';
import dataSegmentDomain from './dataSegment.domain';

import 'angular-ui-sortable';

let dataSegment = angular.module('app.datasegment', [
    'ui.router',
    'ui.bootstrap',
    dataSegmentQuery.name,
    dataSegmentList.name,
    dataSegmentDetail.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.datasegment', {
                abstract: true,
                url: '/datasegment',
                template: '<datasegment></datasegment>'
            });
    })
.directive('datasegment', dataSegmentComponent)
.factory('datasegmentdomain', dataSegmentDomain.factory)
.factory('datasegmentservice', dataSegmentService.factory);
export default dataSegment;