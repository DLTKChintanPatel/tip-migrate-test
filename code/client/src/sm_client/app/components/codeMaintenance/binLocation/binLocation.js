// LINT_TAG EA40CE3DB60D48DC6CEA47689721B26259FF2937345C14409CFDF74B07D4B71F
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import binLocationComponent from './binLocation.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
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
                abstract: false,
                url: '/binlocation',
                params: {
                    accessType: null,
                },
                template: '<binlocation></binlocation>'
            });
    })
.directive('binlocation', binLocationComponent)
.factory('binlocationdomain', binLocationDomain.factory)
.factory('binlocationservice', binLocationService.factory)
export default binLocation;