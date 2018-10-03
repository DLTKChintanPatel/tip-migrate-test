// LINT_TAG F15F6D596C48B8379894F4F976C7D846BB5538DD82565390533ADBB21F080CD2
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