// LINT_TAG 537AB69CA8C4238D19FDA23772D8A40C5E30963EDE7988B04E24B1868318FC19
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import securityGroupFindFormComponent from './securityGroupFindForm.component';

let securityGroupFindFormModule = angular.module('securityGroupFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipsecuritygroupfindform', securityGroupFindFormComponent);

export default securityGroupFindFormModule;