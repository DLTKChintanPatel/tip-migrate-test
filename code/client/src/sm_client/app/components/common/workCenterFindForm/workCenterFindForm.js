// LINT_TAG C1709A088F3EECA713C54C08F9AC34C1CE31BA5C174B6CA62207A1C2A5448E46
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import workCenterFindFormComponent from './workCenterFindForm.component';

let workCenterFindFormModule = angular.module('workcenterfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipworkcenterfindform', workCenterFindFormComponent);

export default workCenterFindFormModule;