// LINT_TAG 29A64C0D783C05DA02108F60F7A6EA22BBDD541BDFCB25B9FB977911597453EE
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