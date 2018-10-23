// LINT_TAG 543B79E80411BA9E662265AA034873C3FA8E808CEEB9ADCD8CC7659F92573605
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import locationCodeBinLocationComponent from './locationCodeBinLocation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import locationCodeBinLocationService from './locationCodeBinLocation.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let locationCodeBinLocation = angular.module('locationcodebinlocation', [
    'ui.router','dx','ngSanitize','app.common','ui.sortable'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.commoditycode.locationcodebinlocation', {
                url: '/locationcodebinlocation',
                template: '<locationcodebinlocation></locationcodebinlocation>'
            });
    })
.directive('locationcodebinlocation', locationCodeBinLocationComponent)
.factory('locationCodeBinLocationService', locationCodeBinLocationService.factory);

export default locationCodeBinLocation;
