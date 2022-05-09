// LINT_TAG A5E48D6B4BDB1FDE70535035B5E0FF70183EE3CA6B9F6E08AD77C87D6896A361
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
import spcParameters from './spcAdministration/spcModuleSetup/spcParameters/spcParameters';
import spcPastResults from './spcProcess/spcPastResults/spcPastResults';
import 'angular-ui-sortable';

let statisticalProcessControl = angular.module('app.statisticalprocesscontrol', [
        'ui.router',
        'ui.bootstrap',
        spcParameters.name,
        spcPastResults.name
])
    .config(($stateProvider, $urlRouterProvider) => {
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.statisticalprocesscontrol', {
                abstract: true,
                url: '/statisticalprocesscontrol',
                template: '<statisticalprocesscontrol></statisticalprocesscontrol>'
            });
    })
    .directive('statisticalprocesscontrol', statisticalProcessControlComponent)
    .factory('statisticalProcessControlDomain', statisticalProcessControlDomain.factory);
export default statisticalProcessControl;
