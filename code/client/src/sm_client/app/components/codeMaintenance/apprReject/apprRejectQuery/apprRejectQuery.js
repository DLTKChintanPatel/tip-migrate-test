// LINT_TAG 6533CC3424AC9AEFC96BCF763A232985D9472FF0ABBFBDB5B7CF24269A9DE466
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import apprRejectQueryComponent from './apprRejectQuery.component';
import apprRejectQueryService from './apprRejectQuery.svc';

let apprRejectQuery = angular.module('apprRejectQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.apprreject.apprrejectquery', {
                "url":      '/apprrejectquery',
                "template": '<apprrejectquery></apprrejectquery>'
            });
    })
    .directive('apprrejectquery', apprRejectQueryComponent)
    .factory('apprRejectQueryService', apprRejectQueryService.factory);

export default apprRejectQuery;