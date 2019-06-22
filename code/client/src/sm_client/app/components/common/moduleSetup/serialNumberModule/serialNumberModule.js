// LINT_TAG 2BF696DA12B7EA057524532D5AFB1D04D774922FB43AB72585E233EDA3990FA6
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import serialNumberModuleComponent from './serialNumberModule.component';
import messageDialogBox from "../../../messageDialogBox/messageDialogBox";

let serialNumberModule = angular.module('serialNumberModuleSetup', [
        'ui.router', 'ui.bootstrap', 'ui.sortable', messageDialogBox.name
    ])
    .directive('serialnumbermodulesetup', serialNumberModuleComponent);

export default serialNumberModule;
