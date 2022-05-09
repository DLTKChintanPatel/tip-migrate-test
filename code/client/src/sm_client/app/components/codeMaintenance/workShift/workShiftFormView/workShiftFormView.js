// LINT_TAG 9AF03A3AA8E6344C024DBB36BB68F0B3C7C598AAF81E5657196860D3A8E5C98B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
