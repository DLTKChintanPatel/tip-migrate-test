// LINT_TAG 2C99E9937B8933BC8EDD05B254A241F9B7380F2B08C47A6E2C986114ECD0F3E3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import preventionControlFormViewComponent from './preventionControlFormView.component';
import preventionControlFormViewService from './preventionControlFormView.svc';

let preventionControlFormView = angular.module('preventionControlFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.preventioncontrol.preventioncontrolformview', {
                "url":      '/preventioncontrolformview',
                "template": '<preventioncontrolformview></preventioncontrolformview>'
            });
    })
    .directive('preventioncontrolformview', preventionControlFormViewComponent)
    .factory('preventionControlFormViewService', preventionControlFormViewService.factory);

export default preventionControlFormView;