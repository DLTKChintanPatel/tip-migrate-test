// LINT_TAG 3EF104CCF87F293DBFF5FEFD02442C1B1BC8CB8B5390486C69D6FFC34BAD4693
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../../grid/grid';
import preventionControlQueryComponent from './preventionControlQuery.component';
import preventionControlQueryService from './preventionControlQuery.svc';

let preventionControlQuery = angular.module('preventionControlQuery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.preventioncontrol.preventioncontrolquery', {
                "url":      '/preventioncontrolquery',
                "template": '<preventioncontrolquery></preventioncontrolquery>'
            });
    })
    .directive('preventioncontrolquery', preventionControlQueryComponent)
    .factory('preventionControlQueryService', preventionControlQueryService.factory);

export default preventionControlQuery;