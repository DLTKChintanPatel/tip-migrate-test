// LINT_TAG 65B3F95776D341228473E2110FB79E7405A8FA4860B153BB32241C7B3AB93961
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import traceableBOMLowerRelComponent from './traceableBOMLowerRel.component';
import traceableBOMLowerRelService from './traceableBOMLowerRel.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let traceableBOMLowerRelModule = angular.module('app.traceablebom.traceablebomlowerrel', [
	'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.traceablebom.traceablebomlowerrel', {
                url: '/traceablebomlowerrel',
                template: '<traceablebomlowerrel></traceablebomlowerrel>'
            });
    })
    .directive('traceablebomlowerrel', traceableBOMLowerRelComponent)
    .factory('traceableBOMLowerRelService', traceableBOMLowerRelService.factory);

export default traceableBOMLowerRelModule;
