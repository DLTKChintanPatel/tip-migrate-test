// LINT_TAG E15820AD889EF507DDD04DBCB3BE5BD9DC55088199F5CA17F1FA283889C8B611
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import sampleAdjustQueryComponent from './sampleAdjustQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import sampleAdjustQueryService from './sampleAdjustQuery.svc';

import 'angular-ui-sortable';
let sampleAdjustQuery = angular.module('sampleAdjustQuery', [
    'ui.router',
    'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.sampleadjust.sampleadjustquery', {
                "abstract": false,
                "url":      '/sampleadjustquery',
                "template": '<sampleadjustquery></sampleadjustquery>'
            });
    })
    .directive('sampleadjustquery', sampleAdjustQueryComponent)
    .factory('sampleAdjustQueryService', sampleAdjustQueryService.factory);
export default sampleAdjustQuery;