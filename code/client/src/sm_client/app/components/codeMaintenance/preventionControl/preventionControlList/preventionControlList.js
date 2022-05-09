// LINT_TAG 7B0FEBD9A2B195F39403667FE594F4E7391CB050178474776ADBA81F6CAC192F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import preventionControlListComponent from './preventionControlList.component';
import preventionControlListService from './preventionControlList.svc';

let preventionControlList = angular.module('preventionControlList', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.preventioncontrol.preventioncontrollist', {
                "url":      '/preventioncontrollist',
                "template": '<preventioncontrollist></preventioncontrollist>'
            });
    })
    .directive('preventioncontrollist', preventionControlListComponent)
    .factory('preventionControlListService', preventionControlListService.factory);

export default preventionControlList;