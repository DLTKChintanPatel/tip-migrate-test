// LINT_TAG 38300C8D9484369BAA499499275ECF775B422BA72E89E27EF8AA490413C156D1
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