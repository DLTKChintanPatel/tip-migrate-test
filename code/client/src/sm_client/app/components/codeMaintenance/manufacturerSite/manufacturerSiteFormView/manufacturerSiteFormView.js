// LINT_TAG DA6C4124DF521CDAD738E5A91F4DE69BD92A1632CA02A7F012F264136D6E25B6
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
