// LINT_TAG 6351E7F924E423101BFF969F47647F44E64898EA58548A2C30BB582760A79203
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import machineCodeFindFormComponent from './machineCodeFindForm.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';

let machineCodeFindFormModule = angular.module('machinecodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipmachinecodefindform', machineCodeFindFormComponent);

export default machineCodeFindFormModule;