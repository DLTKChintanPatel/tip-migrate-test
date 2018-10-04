// LINT_TAG 4B0EB6304D66AE0257A17465CE33650CFBE6979123C029BCF79AFEBF9990A597
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import workShiftFormViewComponent from './workShiftFormView.component';
import workShiftFormViewService from './workShiftFormView.svc';

let workShiftFormView = angular.module('workShiftFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.workshift.workshiftformview', {
                url: '/workshiftformview',
                template: '<workshiftformview></workshiftformview>'
            });
    })
    .directive('workshiftformview', workShiftFormViewComponent)
    .factory('workShiftFormViewService', workShiftFormViewService.factory);

export default workShiftFormView;
