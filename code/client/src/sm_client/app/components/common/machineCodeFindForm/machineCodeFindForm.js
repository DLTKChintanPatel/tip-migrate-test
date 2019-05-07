// LINT_TAG 63FD32B39BA5756EC9F1784B377EBB487D2B1F3B1016DFF72D78B0A596BFBFFB
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import machineCodeFindFormComponent from './machineCodeFindForm.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';

let machineCodeFindFormModule = angular.module('machinecodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipmachinecodefindform', machineCodeFindFormComponent);

export default machineCodeFindFormModule;