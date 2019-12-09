// LINT_TAG 9086922ADF5ED2819007FCAC88551D7D6F37204BFA0DF726E34B2E2E8FFB9BA0
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sampleAdjustDetailComponent from './sampleAdjustDetail.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import sampleAdjustDetailService from './sampleAdjustDetail.svc';

import 'angular-ui-sortable';
let sampleAdjustDetail = angular.module('sampleAdjustDetail', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sampleadjust.sampleadjustdetail', {
                "abstract": false,
                "url":      '/sampleadjustdetail',
                "template": '<sampleadjustdetail></sampleadjustdetail>'
            });
    })
    .directive('sampleadjustdetail', sampleAdjustDetailComponent)
    .factory('sampleAdjustDetailService', sampleAdjustDetailService.factory);
export default sampleAdjustDetail;