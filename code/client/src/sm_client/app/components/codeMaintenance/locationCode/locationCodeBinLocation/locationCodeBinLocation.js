// LINT_TAG 1858DB12825E996C196C9B18F021798A26DBAF6AD6828AE43789DF694A9020DE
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
            .state('app.codemaintenance.locationcode.locationcodebinlocation', {
                url: '/locationcodebinlocation',
                template: '<locationcodebinlocation></locationcodebinlocation>'
            });
    })
.directive('locationcodebinlocation', locationCodeBinLocationComponent)
.factory('locationCodeBinLocationService', locationCodeBinLocationService.factory);

export default locationCodeBinLocation;
