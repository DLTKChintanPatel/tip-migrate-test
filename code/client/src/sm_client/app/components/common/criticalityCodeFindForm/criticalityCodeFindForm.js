'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import criticalityCodeFindFormComponent from './criticalityCodeFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let criticalityCodeFindFormModule = angular.module('criticalitycodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
.directive('tipcriticalitycodefindform', criticalityCodeFindFormComponent);

export default criticalityCodeFindFormModule;