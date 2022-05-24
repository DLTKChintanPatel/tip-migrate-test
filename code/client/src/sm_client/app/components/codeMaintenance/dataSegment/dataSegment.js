// LINT_TAG EF2C75D22D05C6DE43EDE03CFEC5FEDEFE82F640F018879A222BDC406419CDE7
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import dataSegmentComponent from './dataSegment.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import dataSegmentService from './dataSegment.svc';
import dataSegmentQuery from './dataSegmentQuery/dataSegmentQuery';
import dataSegmentList from './dataSegmentList/dataSegmentList';
import dataSegmentDetail from './dataSegmentDetail/dataSegmentDetail';
/// import auditResult from './auditResult/auditResult';
import dataSegmentDomain from './dataSegment.domain';
import tipqaUi from '../../common/tipqaui/tipqaUi';

import 'angular-ui-sortable';

let dataSegment = angular.module('app.datasegment', [
    'ui.router',
    'ui.bootstrap',
    dataSegmentQuery.name,
    dataSegmentList.name,
    dataSegmentDetail.name,
    tipqaUi.name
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