// LINT_TAG 1CF1CA08C2A4C24C48AC5D083F89B11391BC91A86087C106740882700EC47830
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import environmentFormViewComponent from './environmentFormView.component';
import environmentFormViewService from './environmentFormView.svc';

let environmentFormView = angular.module('environmentFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.environment.environmentformview', {
                url: '/environmentformview',
                template: '<environmentformview></environmentformview>'
            });
    })
    .directive('environmentformview', environmentFormViewComponent)
    .factory('environmentFormViewService', environmentFormViewService.factory);

export default environmentFormView;
