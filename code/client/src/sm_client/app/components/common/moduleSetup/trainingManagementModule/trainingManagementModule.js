// LINT_TAG E620F579417703FEBF803C0B2AD7591FDF5E6747D41F0EC934E2771E77C7A69D
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import trainingManagementModuleComponent from './trainingManagementModule.component';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let trainingManagementModule = angular.module('trainingManagementModuleSetup', [
    'ui.router', 'ui.bootstrap', 'ui.sortable',
    messageDialogBox.name
])
.directive('trainingmanagementmodule', trainingManagementModuleComponent);

export default trainingManagementModule;