// LINT_TAG D6E45877FA52FBC57A37E304127A81FD3CE112BA1160BAF73EAB549D74B96CC4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import trainingManagementModuleComponent from './trainingManagementModule.component';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let trainingManagementModule = angular.module('trainingManagementModuleSetup', [
    'ui.router', 'ui.bootstrap', 'ui.sortable',
    messageDialogBox.name
])
.directive('trainingmanagementmodule', trainingManagementModuleComponent);

export default trainingManagementModule;