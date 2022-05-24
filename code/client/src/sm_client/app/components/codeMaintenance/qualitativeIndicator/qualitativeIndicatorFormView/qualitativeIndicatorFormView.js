'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from './../../../grid/grid';
import qualitativeIndicatorFormViewComponent from './qualitativeIndicatorFormView.component';
import qualitativeIndicatorFormViewService from './qualitativeIndicatorFormView.svc';

let qualitativeIndicatorFormView = angular.module('qualitativeIndicatorFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.qualitativeindicator.qualitativeindicatorformview', {
                "url":      '/qualitativeindicatorformview',
                "template": '<qualitativeindicatorformview></qualitativeindicatorformview>'
            });
    })
    .directive('qualitativeindicatorformview', qualitativeIndicatorFormViewComponent)
    .factory('qualitativeIndicatorFormViewService', qualitativeIndicatorFormViewService.factory);

export default qualitativeIndicatorFormView;