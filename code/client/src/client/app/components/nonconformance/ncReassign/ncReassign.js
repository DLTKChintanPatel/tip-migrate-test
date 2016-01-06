'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncReassignComponent from './ncReassign.component';
import NcReassignService from './ncReassign.service';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';

let ncReassignModule = angular.module('ncReassign', [
	'ui.router', 'ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.nonconformance.ncreassign', {
                url: '/ncreassign',
                template: '<ncreassign></ncreassign>',
                params: {
                    ncCreateObj : null
                }
            });
    })
.directive('ncreassign', ncReassignComponent)
    .factory('ncReassignService', NcReassignService.factory);

export default ncReassignModule;

