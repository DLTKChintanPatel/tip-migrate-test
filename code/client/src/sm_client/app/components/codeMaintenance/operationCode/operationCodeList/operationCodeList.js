// LINT_TAG D39D0C47597D8EA0ED10A931148DEF2D3E2F0D64E5C3E195DEE98A801954689F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationCodeListComponent from './operationCodeList.component';
import operationCodeListService from './operationCodeList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let operationCodeList = angular.module('operationcodelist', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationcode.operationcodelist', {
                "url":      '/operationcodelist',
                "template": '<operationcodelist></operationcodelist>'
            });
    })
    .directive('operationcodelist', operationCodeListComponent)
    .factory('operationCodeListService', operationCodeListService.factory);

export default operationCodeList;