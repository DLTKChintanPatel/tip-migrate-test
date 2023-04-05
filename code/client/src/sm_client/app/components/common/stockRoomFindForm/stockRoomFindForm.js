// LINT_TAG 21D6A25D8E4A19509D126EE46703CFF965210C6505527EB125EFA048657B574B
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import stockRoomFindFormComponent from './stockRoomFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let stockRoomFindFormModule = angular.module('stockroomfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipstockroomfindform', stockRoomFindFormComponent);

export default stockRoomFindFormModule;