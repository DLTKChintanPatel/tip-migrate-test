// LINT_TAG 3E8C9186B8D03DD7468E6E5E590413CCA07A5D8688336F203E885090BADDB98E
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import assetFamilyQueryComponent from './assetFamilyQuery.component';
import assetFamilyQueryService from './assetFamilyQuery.svc';

let assetFamilyQuery = angular.module('assetFamilyQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.codemaintenance.assetfamily.assetfamilyquery', {
            "url":      '/assetfamilyquery',
            "template": '<assetfamilyquery></assetfamilyquery>'
        });
    })
    .directive('assetfamilyquery', assetFamilyQueryComponent)
    .factory('assetFamilyQueryService', assetFamilyQueryService.factory);

export default assetFamilyQuery;