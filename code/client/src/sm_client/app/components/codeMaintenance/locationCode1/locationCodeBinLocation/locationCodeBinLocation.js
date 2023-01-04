// LINT_TAG AD12496408FE1112CDD5189D723FDFFB990D517C20789CB72D95167695E0712B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import locationCodeBinLocationComponent from './locationCodeBinLocation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import locationCodeBinLocationService from './locationCodeBinLocation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let locationCodeBinLocation = angular.module('locationcodebinlocation', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.locationcode.locationcodebinlocation', {
                url: '/locationcodebinlocation',
                template: '<locationcodebinlocation></locationcodebinlocation>'
            });
    })
.directive('locationcodebinlocation', locationCodeBinLocationComponent)
.factory('locationCodeBinLocationService', locationCodeBinLocationService.factory);

export default locationCodeBinLocation;
