// LINT_TAG 7B8A52426EEE475048833B23CEF0308040D4EBDCF716F0336D22686CB475B46E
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