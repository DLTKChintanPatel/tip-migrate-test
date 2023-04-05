// LINT_TAG C2D3D5EC4A463735C16593462157503FB8F684657F4FACFF505A629FC02A1845
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
//import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import assetTypeStockRoomSelectComponent from './assetTypeStockRoomSelect.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';

let assetTypeStockRoomSelectModule = angular.module('assettypestockroomselect', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipassettypestockroomselect', assetTypeStockRoomSelectComponent);

export default assetTypeStockRoomSelectModule;