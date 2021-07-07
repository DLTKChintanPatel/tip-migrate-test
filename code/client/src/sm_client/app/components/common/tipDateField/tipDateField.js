// LINT_TAG FB3291C4153C76A55FCF73A88CF74BD48A81B8FF1353D4D29499003CA331E5C3
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import tipDateFieldComponent from './tipDateField.component';
import MessageBoxDialog from '../../messageDialogBox/messageDialogBox';

let tipDateFieldModule = angular.module('tipDateField', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', MessageBoxDialog.name
])
    .directive('tipDateField', tipDateFieldComponent);

export default tipDateFieldModule;