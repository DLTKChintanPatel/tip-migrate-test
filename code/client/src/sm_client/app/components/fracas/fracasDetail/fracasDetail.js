// LINT_TAG 82F0D38949F93AE964B8DD7FFBD7C80E2701E864C1ACE34E51AF8CBB51CB7B61
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import fracasDetailComponent from './fracasDetail.component';
import fracasDetailService from './fracasDetail.svc';


let fracasDetail = angular.module('fracasDetail', [
	'ui.router','dx','ngSanitize','app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fracas.fracasdetail', {
                url: '/fracasdetail',
                template: '<fracasdetail></fracasdetail>'
            });
    })
.directive('fracasdetail', fracasDetailComponent)
.factory('fracasDetailService', fracasDetailService.factory);

export default fracasDetail;