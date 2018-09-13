'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import dispositionCodeFormViewComponent from './dispositionCodeFormView.component';
import dispositionCodeFormViewService from './dispositionCodeFormView.svc';

let dispositionCodeFormView = angular.module('dispositionCodeFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.dispositioncode.dispositioncodeformview', {
                url: '/dispositioncodeformview',
                template: '<dispositioncodeformview></dispositioncodeformview>'
            });
    })
.directive('dispositioncodeformview', dispositionCodeFormViewComponent)
.factory('dispositionCodeFormViewService', dispositionCodeFormViewService.factory);

export default dispositionCodeFormView;