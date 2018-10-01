// LINT_TAG 38360D08CD4F3B314F3988238CF8A50DEDCE666077342762FF6DB6952F8C5739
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