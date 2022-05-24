// LINT_TAG E5ECCA45C195840F20E305A678432845CD2810F8FC2BC3DE7C0865804614A6DF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import securityGroupFindFormComponent from './securityGroupFindForm.component';

let securityGroupFindFormModule = angular.module('securityGroupFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipsecuritygroupfindform', securityGroupFindFormComponent);

export default securityGroupFindFormModule;