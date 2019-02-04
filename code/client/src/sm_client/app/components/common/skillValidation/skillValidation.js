// LINT_TAG F03307AF806B0CB4FA1732004655EE6695E90282ED1102D587CEB4C99487FE7C
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import skillValidationComponent from './skillValidation.component';

let skillValidationModule = angular.module('skillvalidation', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
.directive('tipskillvalidation', skillValidationComponent);

export default skillValidationModule;