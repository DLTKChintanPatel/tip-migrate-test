// LINT_TAG 216674CBE77F99F889DFB1B9B72374B63977EC3B4DC67165BF1C24533E586B55
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import riPartGroupQueryComponent from './riPartGroupQuery.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import riPartGroupQueryService from './riPartGroupQuery.svc';
import 'angular-ui-sortable';
import Grid from '../../../grid/grid';

let ripartgroupquery = angular.module('ripartgroupquery', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'ui.sortable',
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.ripartgrouptocommonrelation.ripartgroupquery', {
                "url":      '/ripartgroupquery',
                "template": '<ripartgroupquery></ripartgroupquery>',
                "params":   {
                    "accessType": null
                }
            });
    })
    .directive('ripartgroupquery', riPartGroupQueryComponent)
    .factory('riPartGroupQueryService', riPartGroupQueryService.factory);

export default ripartgroupquery;
