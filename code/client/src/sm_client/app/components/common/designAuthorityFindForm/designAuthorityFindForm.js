// LINT_TAG D8393B89095EA7189A1DC69214C7C193AD5F6ECFBA6F8FD931295DC973BFC509
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import designAuthorityFindFormComponent from './designAuthorityFindForm.component';

let designAuthorityFindFormModule = angular.module('designauthorityfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdesignauthorityfindform', designAuthorityFindFormComponent);

export default designAuthorityFindFormModule;