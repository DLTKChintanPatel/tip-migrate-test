// LINT_TAG ABB84767FC658C333158BBC2D99DCA718509E42A983C485CE04BDA7418428054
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
