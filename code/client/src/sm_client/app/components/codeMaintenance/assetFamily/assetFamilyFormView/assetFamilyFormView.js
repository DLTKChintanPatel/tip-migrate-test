// LINT_TAG FA0FEEF7DBEA0C6719BE0ED619694423626EEF2373D8581CE6AE652CFA199647
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import assetFamilyFormViewComponent from './assetFamilyFormView.component';
import assetFamilyFormViewService from './assetFamilyFormView.svc';

let assetFamilyFormView = angular.module('assetFamilyFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');
        $stateProvider.state('app.codemaintenance.assetfamily.assetfamilyformview', {
            "url":      '/assetfamilyformview',
            "template": '<assetfamilyformview></assetfamilyformview>'
        });
    })
    .directive('assetfamilyformview', assetFamilyFormViewComponent)
    .factory('assetFamilyFormViewService', assetFamilyFormViewService.factory);

export default assetFamilyFormView;