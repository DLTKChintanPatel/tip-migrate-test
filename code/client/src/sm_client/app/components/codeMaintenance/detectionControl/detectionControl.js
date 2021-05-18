// LINT_TAG 7F94493F91DEC53C245AAEBFE63FD120BAB98119CEF3B6DF10A0E60968BAE24B
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import detectionControlComponent from './detectionControl.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import detectionControlService from './detectionControl.svc';
import detectionControlQuery from './detectionControlQuery/detectionControlQuery';
import detectionControlList from './detectionControlList/detectionControlList';
import detectionControlFormView from './detectionControlFormView/detectionControlFormView';
import detectionControlDomain from './detectionControl.domain';

import 'angular-ui-sortable';

let detectionControl = angular.module('detectioncontrol', [
    'ui.router',
    'ui.bootstrap',
    detectionControlQuery.name,
    detectionControlList.name,
    detectionControlFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.detectioncontrol', {
                "abstract": false,
                "url":      '/detectioncontrol',
                "params":   {
                    "accessType": null,
                },
                "template": '<detectioncontrol></detectioncontrol>'
            });
    })
    .directive('detectioncontrol', detectionControlComponent)
    .factory('detectioncontroldomain', detectionControlDomain.factory)
    .factory('detectioncontrolservice', detectionControlService.factory);
export default detectionControl;