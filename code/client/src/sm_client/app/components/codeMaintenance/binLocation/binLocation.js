// LINT_TAG 31F24B5AA7A26428E7A8798171CF130AD68880CC4D20B893A2F43B5A516C079F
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