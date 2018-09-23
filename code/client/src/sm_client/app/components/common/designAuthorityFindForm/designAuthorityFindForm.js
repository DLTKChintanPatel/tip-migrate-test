// LINT_TAG DBFF9D2BE67BD1BD0548D305F97969AFC8C7B5154189CF944386F4A8A1D6F6B8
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