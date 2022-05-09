// LINT_TAG 514EAEE4FEE207706220237373B64094202460C6F59F0AF622F76AEDF00D8762
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import projectFormViewComponent from './projectFormView.component';
import projectFormViewService from './projectFormView.svc';

let projectFormView = angular.module('projectFormView', [
        'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
    ])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.project.projectformview', {
                url: '/projectformview',
                template: '<projectformview></projectformview>'
            });
    })
    .directive('projectformview', projectFormViewComponent)
    .factory('projectFormViewService', projectFormViewService.factory);

export default projectFormView;
