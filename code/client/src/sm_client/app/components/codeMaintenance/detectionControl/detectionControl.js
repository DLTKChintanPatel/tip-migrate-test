// LINT_TAG 7F218FA1FDCA895A10EF001772CA86F15E3F11B2FD5629A91C62C8F7C8ED1E7D
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import detectionControlComponent from './detectionControl.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';
import detectionControlService from './detectionControl.svc';
import detectionControlQuery from './detectionControlQuery/detectionControlQuery';
import detectionControlList from './detectionControlList/detectionControlList';
import detectionControlFormView from './detectionControlFormView/detectionControlFormView';
import detectionControlDomain from './detectionControl.domain';

import 'angular-ui-sortable';

let detectionControl = angular.module('detectioncontrol', [
    'ui.router',
    'ui.bootstrap',
    messageDialogBox.name,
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