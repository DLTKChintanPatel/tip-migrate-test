// LINT_TAG 1EA4D1F219ED0A328492C9DD23C416CDC15434E6BC88E8594B076005797EC70F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import supplierMasterAuditTrail from './supplierMasterAuditTrail.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let supplierMasterAuditModule = angular.module('tipsuppliermasteraudittrail', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipsuppliermasteraudittrail', supplierMasterAuditTrail);

export default supplierMasterAuditModule;