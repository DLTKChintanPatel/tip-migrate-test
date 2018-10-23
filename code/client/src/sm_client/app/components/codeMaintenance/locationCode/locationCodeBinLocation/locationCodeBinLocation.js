// LINT_TAG 492AE3241C90CBC10C525B46E70F2176A72BC91C387E5F255DFA28FEEB7833AE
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
