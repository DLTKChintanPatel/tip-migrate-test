// LINT_TAG 7B43F2D31790E2E497855D45A99E6E766BC18C9B54139B3DFF3F4AA0E948CE3B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sampleAdjustComponent from './sampleAdjust.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import sampleAdjustQuery from './sampleAdjustQuery/sampleAdjustQuery';
import sampleAdjustList from './sampleAdjustList/sampleAdjustList';
import sampleAdjustDetail from './sampleAdjustDetail/sampleAdjustDetail';
import sampleAdjustService from './sampleAdjust.svc';
import sampleAdjustDomain from './sampleAdjust.domain';

import 'angular-ui-sortable';
let sampleAdjust = angular.module('sampleAdjust', [
    'ui.router',
    'ui.bootstrap',
    sampleAdjustQuery.name,
    sampleAdjustList.name,
    sampleAdjustDetail.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sampleadjust', {
                "abstract": true,
                "url":      '/sampleadjust',
                "template": '<sampleadjust></sampleadjust>'
            });
    })
    .directive('sampleadjust', sampleAdjustComponent)
    .factory('sampleAdjustDomain', sampleAdjustDomain.factory)
    .factory('sampleAdjustService', sampleAdjustService.factory);
export default sampleAdjust;