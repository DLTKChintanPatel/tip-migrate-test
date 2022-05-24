// LINT_TAG 1A4EB3481BEDCD433C1A9510ECC7B76A2F8A7DDE0FB997351026A0BB79086F0C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';
import nonConformanceModuleComponent from './nonConformanceModule.component';

let nonConformanceModule = angular.module('nonConformanceModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable', messageDialogBox.name
])
    .directive('nonconformancemodule', nonConformanceModuleComponent);

export default nonConformanceModule;