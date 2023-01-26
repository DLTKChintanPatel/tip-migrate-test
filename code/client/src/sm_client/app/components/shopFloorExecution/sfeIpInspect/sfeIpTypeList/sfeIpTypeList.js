'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';

import ipTypeListComponent from '../../../ipInspect/ipTypeList/ipTypeList.component';
import ipTypeListService from '../../../ipInspect/ipTypeList/ipTypeList.service';

import controller from '../../../ipInspect/ipInspectResult/ipInspectResult.controller';
import template from '../../../ipInspect/ipInspectResult/ipInspectResult.html-modified.js';


let ipTypeList = angular.module('sfeiptypelist', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.shopfloorexecution.sfeipinspect.sfeiptypelist', {
                url: '/sfeiptypelist',
                template: '<sfeiptypelist></sfeiptypelist>'
            });
    })
.directive('sfeiptypelist', ipTypeListComponent)
.factory('ipTypeListService', ipTypeListService.factory);

export default ipTypeList;
