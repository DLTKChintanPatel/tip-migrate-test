// LINT_TAG FC348E5EA88D6B5E08A31FBD1D3745DB27E39A840EA8ED11C65010A7862B8227
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import criticalityCodeFindFormComponent from './criticalityCodeFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let criticalityCodeFindFormModule = angular.module('criticalitycodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
.directive('tipcriticalitycodefindform', criticalityCodeFindFormComponent);

export default criticalityCodeFindFormModule;