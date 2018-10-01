// LINT_TAG A70AC5D4ADADE02B9FEC948A2983B57BF3CFC902087CC352B7481179893B3903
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