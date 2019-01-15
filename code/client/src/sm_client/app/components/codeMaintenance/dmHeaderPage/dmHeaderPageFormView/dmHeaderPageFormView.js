// LINT_TAG 14321633ABC3E1FD6577A35EBEBC05041175987A9DC68C5DA0E83E4E264DB7DA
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