'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import updateLocationComponent from './updateLocation.component';
import updateLocationService from './updateLocation.svc';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let updateLocationModule = angular.module('updateLocation', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.assetmanagement.updatelocation', {
                url: '/updatelocation',
                params: { data: null },
                template: '<updatelocation></updatelocation>'
            });
    })
.directive('updatelocation', updateLocationComponent)
.factory('updateLocationService', updateLocationService.factory);


export default updateLocationModule;
