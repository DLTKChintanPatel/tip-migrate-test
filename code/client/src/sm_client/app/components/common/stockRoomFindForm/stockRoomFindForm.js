// LINT_TAG 3AFBD66C51A3907390FD0F26EE7964F03346230CF20066017F0F676F79297B72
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

let stockRoomFindFormModule = angular.module('tooltypefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipstockRoomfindform', stockRoomFindFormComponent);

export default stockRoomFindFormModule;