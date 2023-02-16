'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import woSerialNumbersComponent from './woSerialNumbers.component';
import woSerialNumbersService from './woSerialNumbers.svc';

let woSerialNumbers = angular.module('woSerialNumbers', [
    'ui.router',
    'dx',
    'ngSanitize',
    'app.common',
    'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.masterdata.mdworkorder.woserialnumbers', {
                url: '/woserialnumbers',
                template: '<woserialnumbers></woserialnumbers>'
            });
    })
.directive('woserialnumbers', woSerialNumbersComponent)
.factory('woSerialNumbersService', woSerialNumbersService.factory);

export default woSerialNumbers;