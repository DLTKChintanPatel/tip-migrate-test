// LINT_TAG 924FAEE00E7FD876C536BDF044F9EA48AB1389BA88833CE7B248DBC90A585730
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import dataSegmentFindFormComponent from './dataSegmentFindForm.component';

let dataSegmentFindFormModule = angular.module('datasegmentfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipdatasegmentfindform', dataSegmentFindFormComponent);

export default dataSegmentFindFormModule;