'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import ncreassignComponent from './ncreassign.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ncreassignModule = angular.module('ncreassign', [
	'ui.router','ui.bootstrap'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncreassign', {
                url: '/ncreassign',
                template: '<ncreassign></ncreassign>'
            });
    })
.directive('ncreassign', ncreassignComponent);

export default ncreassignModule;
