// LINT_TAG 21C65A7E11413EE25F66CB6BD7E57AE501785B0ABDD45ADC2FB35A8397932C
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