// LINT_TAG 8B6068ECF7CB11AC0414097F06CCF9BCEF556CF5E63A9BE2067D6E796FD65260
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../../grid/grid';
import dmHeaderPageFormViewComponent from './dmHeaderPageFormView.component';
import dmHeaderPageFormViewService from './dmHeaderPageFormView.svc';

let dmHeaderPageFormView = angular.module('dmHeaderPageFormView', [
	'ui.router','dx','ngSanitize','app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.dmheaderpage.dmheaderpageformview', {
                url: '/dmheaderpageformview',
                template: '<dmheaderpageformview></dmheaderpageformview>'
            });
    })
.directive('dmheaderpageformview', dmHeaderPageFormViewComponent)
.factory('dmHeaderPageFormViewService', dmHeaderPageFormViewService.factory);

export default dmHeaderPageFormView;