'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import operationToCommonListComponent from './operationToCommonList.component';
import operationToCommonListService from './operationToCommonList.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import 'angular-ui-sortable';
import Grid from '../../grid/grid';

let operationToCommonList = angular.module('operationtocommonlist', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.operationtocommonrelation.operationtocommonlist', {
                url: '/operationtocommonlist',
                template: '<operationtocommonlist></operationtocommonlist>'
            });
    })
.directive('operationtocommonlist', operationToCommonListComponent)
.factory('operationToCommonListService', operationToCommonListService.factory);

export default operationToCommonList;