// LINT_TAG D4539CC780EAA64C825BB6FACD36DC6FEF128D4885A5A6A1A4E29276A81C307F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import supplierRatingModuleComponent from '../supplierRatingModule/supplierRatingModule.component';
import messageDialogBox from '../../../messageDialogBox/messageDialogBox';

let supplierRatingModule = angular.module('supplierRatingModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable',
    messageDialogBox.name
])
.directive('supplierratingmodule', supplierRatingModuleComponent);

export default supplierRatingModule;