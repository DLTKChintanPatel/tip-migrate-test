// LINT_TAG 317C6A3782A44ED277FE4660458907F80ACD4C02A8052B88E29655C8A46DBBAC
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import preventionControlComponent from './preventionControl.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress/dist/js/dx.all';
import preventionControlService from './preventionControl.svc';
import preventionControlQuery from './preventionControlQuery/preventionControlQuery';
import preventionControlList from './preventionControlList/preventionControlList';
import preventionControlFormView from './preventionControlFormView/preventionControlFormView';
import preventionControlDomain from './preventionControl.domain';

import 'angular-ui-sortable';

let preventionControl = angular.module('preventioncontrol', [
    'ui.router',
    'ui.bootstrap',
    preventionControlQuery.name,
    preventionControlList.name,
    preventionControlFormView.name
])
    .config(($stateProvider, $urlRouterProvider)=>{
        $urlRouterProvider.otherwise('/');

        $stateProvider
            .state('app.codemaintenance.preventioncontrol', {
                "abstract": false,
                "url":      '/preventioncontrol',
                "params":   {
                    "accessType": null,
                },
                "template": '<preventioncontrol></preventioncontrol>'
            });
    })
    .directive('preventioncontrol', preventionControlComponent)
    .factory('preventioncontroldomain', preventionControlDomain.factory)
    .factory('preventioncontrolservice', preventionControlService.factory);
export default preventionControl;