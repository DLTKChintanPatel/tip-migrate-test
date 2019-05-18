// LINT_TAG 6FD9B0CAEE297EDD046A8C48FF3C3757A3BC0883EF820B115CEB8E1B3061E351
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import stockRoomFindFormComponent from './stockRoomFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let stockRoomFindFormModule = angular.module('stockroomfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipstockroomfindform', stockRoomFindFormComponent);

export default stockRoomFindFormModule;