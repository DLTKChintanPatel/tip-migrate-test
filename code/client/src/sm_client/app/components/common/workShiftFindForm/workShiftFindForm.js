// LINT_TAG 79A0621E3DA41707561D5DEC7BFE17BE07CD447C4DF2858177D20EAC1882BA83
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import workShiftFindFormComponent from './workShiftFindForm.component';

let workShiftFindFormModule = angular.module('workShiftFindForm', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable'
])
.directive('tipworkshiftfindform', workShiftFindFormComponent);

export default workShiftFindFormModule;