// LINT_TAG 2063B0EE3F45DC2DAAEDAA5AA5F495E6C52FE942DD8DE05680AEF3383C6DC63D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import binLocationComponent from './binLocation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import binLocationService from './binLocation.svc';
import binLocationQuery from './binLocationQuery/binLocationQuery';
import binLocationList from './binLocationList/binLocationList';
import binLocationFormView from './binLocationFormView/binLocationFormView';
import binLocationDomain from './binLocation.domain';

import 'angular-ui-sortable';

let binLocation = angular.module('binlocation', [
    'ui.router',
    'ui.bootstrap',
    binLocationQuery.name,
    binLocationList.name,
    binLocationFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.binlocation', {
                "abstract": false,
                "url":      '/binlocation',
                "params":   {
                    "accessType": null,
                },
                "template": '<binlocation></binlocation>'
            });
    })
    .directive('binlocation', binLocationComponent)
    .factory('binlocationdomain', binLocationDomain.factory)
    .factory('binlocationservice', binLocationService.factory);
export default binLocation;