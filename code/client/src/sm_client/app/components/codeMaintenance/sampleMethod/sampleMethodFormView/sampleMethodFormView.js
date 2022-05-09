// LINT_TAG 52689D618E8DD485E26AC8ACA4C063E9AF0DC24229BC9800C901DC8572F32CEA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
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
