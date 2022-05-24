// LINT_TAG 7A486A3598BD13590EF81B607CFA7F374134F6E6B06FAE7BB5BCEF6FD5A4BE7A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import masterDataModuleComponent from './masterDataModule.component';

let masterDataModule = angular.module('masterDataModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('masterdatamodule', masterDataModuleComponent);

export default masterDataModule;