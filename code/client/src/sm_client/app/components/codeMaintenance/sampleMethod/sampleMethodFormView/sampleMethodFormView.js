// LINT_TAG 27F3BEB5ECE11A64457A419A2A2D47187EC88CBD137412DE87382CD89760A568
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from './../../../grid/grid';
import sampleMethodFormViewComponent from './sampleMethodFormView.component';
import sampleMethodFormViewService from './sampleMethodFormView.svc';

let sampleMethodFormView = angular.module('sampleMethodFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.samplemethod.samplemethodformview', {
                url: '/samplemethodformview',
                template: '<samplemethodformview></samplemethodformview>'
            });
    })
    .directive('samplemethodformview', sampleMethodFormViewComponent)
    .factory('sampleMethodFormViewService', sampleMethodFormViewService.factory);

export default sampleMethodFormView;
