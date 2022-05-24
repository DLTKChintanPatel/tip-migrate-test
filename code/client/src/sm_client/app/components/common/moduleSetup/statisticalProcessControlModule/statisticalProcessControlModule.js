// LINT_TAG 744E25CE0FBCD0EB2E7A24FE53FF2E2A84DC991F24DFF90310A014599C2FEF1B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import statisticalProcessControlModuleComponent from '../statisticalProcessControlModule/statisticalProcessControlModule.component';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let statisticalProcessControlModule = angular.module('statisticalProcessControlModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable',
    messageDialogBox.name
])
.directive('statisticalprocesscontrolmodule', statisticalProcessControlModuleComponent);

export default statisticalProcessControlModule;