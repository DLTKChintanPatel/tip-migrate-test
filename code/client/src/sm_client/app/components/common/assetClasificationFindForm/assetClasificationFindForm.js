// LINT_TAG 8C970C94696EAA7A3BB7C0CAE09D90B169FD3D53BB5E5A6C0DC69EC138E0DB61
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import assetClasificationFindFormComponent from './assetClasificationFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let assetClassifictaionFindFormModule = angular.module('tipassetClassifictaionfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipassetClasificationfindform', assetClasificationFindFormComponent);

export default assetClassifictaionFindFormModule;