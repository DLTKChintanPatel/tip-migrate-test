// LINT_TAG 938017B03DFFEF74E998436F3C52FEB8A3A01FFBF6D349423BDBAADE57971970
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import fracasDetailComponent from './fracasDetail.component';
import fracasDetailService from './fracasDetail.svc';

let fracasDetail = angular.module('fracasdetail', [
    'ui.router', 'dx', 'ngSanitize', 'app.common'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.fracas.fracasdetail', {
                "url":      '/fracasdetail',
                "template": '<fracasdetail></fracasdetail>'
            });
    })
    .directive('fracasdetail', fracasDetailComponent)
    .factory('fracasDetailService', fracasDetailService.factory);

export default fracasDetail;