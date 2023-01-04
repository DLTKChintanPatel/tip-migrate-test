// LINT_TAG D32468E3FA055C32257B46CED2FF49F94D6784E785978C7209537E32FABF6AA2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import sampleMethodToSampleSizeFormViewComponent from './sampleMethodToSampleSizeFormView.component';
import sampleMethodToSampleSizeFormViewService from './sampleMethodToSampleSizeFormView.svc';

let sampleMethodToSampleSizeFormView = angular.module('sampleMethodToSampleSizeFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.samplemethodtosamplesize.samplemethodtosamplesizeformview', {
                url: '/samplemethodtosamplesizeformview',
                template: '<samplemethodtosamplesizeformview></samplemethodtosamplesizeformview>'
            });
    })
    .directive('samplemethodtosamplesizeformview', sampleMethodToSampleSizeFormViewComponent)
    .factory('sampleMethodToSampleSizeFormViewService', sampleMethodToSampleSizeFormViewService.factory);

export default sampleMethodToSampleSizeFormView;
