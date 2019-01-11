// LINT_TAG E72AD7B5237C9B6141EE01BAA2B5A3E16390B5C8A35A5BB4E181D36598EF7675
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
