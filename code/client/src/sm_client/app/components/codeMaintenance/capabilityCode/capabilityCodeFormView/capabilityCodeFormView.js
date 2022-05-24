'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import capabilityCodeFormViewComponent from './capabilityCodeFormView.component';
import capabilityCodeFormViewService from './capabilityCodeFormView.svc';

let capabilityCodeFormView = angular.module('capabilityCodeFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.capabilitycode.capabilitycodeformview', {
                "url":      '/capabilitycodeformview',
                "template": '<capabilitycodeformview></capabilitycodeformview>'
            });
    })
    .directive('capabilitycodeformview', capabilityCodeFormViewComponent)
    .factory('capabilityCodeFormViewService', capabilityCodeFormViewService.factory);

export default capabilityCodeFormView;