// LINT_TAG E107FE55BD80328CAF0F58B7D46CCF1A31C65332419BEDAE24D246A61F8ABE37
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import detectionControlFormViewComponent from './detectionControlFormView.component';
import detectionControlFormViewService from './detectionControlFormView.svc';

let detectionControlFormView = angular.module('detectionControlFormView', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.detectioncontrol.detectioncontrolformview', {
                "url":      '/detectioncontrolformview',
                "template": '<detectioncontrolformview></detectioncontrolformview>'
            });
    })
    .directive('detectioncontrolformview', detectionControlFormViewComponent)
    .factory('detectionControlFormViewService', detectionControlFormViewService.factory);

export default detectionControlFormView;