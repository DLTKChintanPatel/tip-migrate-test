// LINT_TAG A277D7A3D2EFF949E6D2858C61056C8ACE0EADB25CE1C899C62E8D8B71C869C
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import statisticalProcessControlComponent from './statisticalProcessControl.component';
import statisticalProcessControlDomain from './statisticalProcessControl.domain';
//import spcParameters from './spcAdministration/spcModuleSetup/spcParameters/spcParameters';
import spcPastResults from './spcProcess/spcPastResults/spcPastResults';
import 'angular-ui-sortable';

let statisticalProcessControl = angular.module('app.statisticalprocesscontrol', [
    'ui.router',
    'ui.bootstrap',
    //spcParameters.name,
    //spcPastResults.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol', {
                "abstract": true,
                "url":      '/statisticalprocesscontrol',
                "template": '<statisticalprocesscontrol></statisticalprocesscontrol>'
            });
    })
    .directive('statisticalprocesscontrol', statisticalProcessControlComponent)
    .factory('statisticalProcessControlDomain', statisticalProcessControlDomain.factory);
export default statisticalProcessControl;
