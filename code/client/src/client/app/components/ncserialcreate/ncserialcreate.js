'use strict';
import angular from 'angular';
import 'angular-ui-router';
import ncserialcreateComponent from './ncserialcreate.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/bower-devextreme';

let ncserialcreateModule = angular.module('ncserialcreate', [
	'ui.router'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ncserialcreate', {
                url: '/ncserialcreate',
                template: '<ncserialcreate></ncserialcreate>'
            });
    })
.directive('ncserialcreate', ncserialcreateComponent);

export default ncserialcreateModule;
