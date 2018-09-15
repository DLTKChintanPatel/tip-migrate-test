// LINT_TAG 831C6724B897F1289F146F233425EBBDF5D548F938B1F2B2901E6A134A14BDAD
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