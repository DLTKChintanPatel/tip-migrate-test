// LINT_TAG 54D54E8CF943DBF90980F8C8058289BF4F6B325A38BB76A1F439476634C7CA6C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import shopFloorExecutionModuleComponent from './shopFloorExecutionModule.component';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let shopFloorExecutionModule = angular.module('shopFloorExecutionModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable', messageDialogBox.name
])
.directive('shopfloorexecutionmodule', shopFloorExecutionModuleComponent);

export default shopFloorExecutionModule;