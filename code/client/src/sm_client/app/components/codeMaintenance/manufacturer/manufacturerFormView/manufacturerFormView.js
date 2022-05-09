// LINT_TAG C40F5B308449AD68EF4119E76A40C7B00266994A26B7C139DD1FCF3E8C65847D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import manufacturerFormViewComponent from './manufacturerFormView.component';
import manufacturerFormViewService from './manufacturerFormView.svc';

let manufacturerFormView = angular.module('manufacturerFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturer.manufacturerformview', {
                url: '/manufacturerformview',
                template: '<manufacturerformview></manufacturerformview>'
            });
    })
    .directive('manufacturerformview', manufacturerFormViewComponent)
    .factory('manufacturerFormViewService', manufacturerFormViewService.factory);

export default manufacturerFormView;
