// LINT_TAG C974985AA8457EC8626D8FC192658DAC6F7B9CA807F251E07787E1F0E8342CCF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
