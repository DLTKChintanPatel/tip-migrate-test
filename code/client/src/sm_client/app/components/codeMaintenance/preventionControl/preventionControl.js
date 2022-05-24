// LINT_TAG 649C58A66E4E37295B7863F9ECA96B6CC8B14AA3A020EF5A79C64130718C524D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import preventionControlComponent from './preventionControl.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import preventionControlService from './preventionControl.svc';
import preventionControlQuery from './preventionControlQuery/preventionControlQuery';
import preventionControlList from './preventionControlList/preventionControlList';
import preventionControlFormView from './preventionControlFormView/preventionControlFormView';
import preventionControlDomain from './preventionControl.domain';

import 'angular-ui-sortable';

let preventionControl = angular.module('preventioncontrol', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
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