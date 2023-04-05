// LINT_TAG 6C3775E22A26E72A79EF161716C76489424E37CCB16284D97CAD4B935C0C3143
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import stockRoomLocFindFormComponent from './stockRoomLocFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let stockRoomLocFindFormModule = angular.module('stockroomlocfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipstockroomlocfindform', stockRoomLocFindFormComponent);

export default stockRoomLocFindFormModule;