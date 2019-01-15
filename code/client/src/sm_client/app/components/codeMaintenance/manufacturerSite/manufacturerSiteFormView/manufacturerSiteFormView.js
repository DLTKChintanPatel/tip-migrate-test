// LINT_TAG 6ABBA38D623CA5441B10F26815838CFFF031CDAA6F7DB29A483D711D43E00FB2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import manufacturerSiteFormViewComponent from './manufacturerSiteFormView.component';
import manufacturerSiteFormViewService from './manufacturerSiteFormView.svc';

let manufacturerSiteFormView = angular.module('manufacturerSiteFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.manufacturersite.manufacturersiteformview', {
                url: '/manufacturersiteformview',
                template: '<manufacturersiteformview></manufacturersiteformview>'
            });
    })
    .directive('manufacturersiteformview', manufacturerSiteFormViewComponent)
    .factory('manufacturerSiteFormViewService', manufacturerSiteFormViewService.factory);

export default manufacturerSiteFormView;
