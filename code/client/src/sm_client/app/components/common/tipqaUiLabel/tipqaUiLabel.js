// LINT_TAG 5A7D39D000846B9D1A23635806DBEA69862DD188D74B27095AE2A0AFC57897C2
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import tipqaUiLabelComponent from './tipqaUiLabel.component';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import 'angular-ui-sortable';
import autoGrowableTextBox from "../autoGrowableTextBox/autoGrowableTextBox";

let tipqaUiLabelModule = angular.module('tipqaUiLabel', [
    autoGrowableTextBox.name
])
    .directive('tipqaUiLabel', tipqaUiLabelComponent);

export default tipqaUiLabelModule;
