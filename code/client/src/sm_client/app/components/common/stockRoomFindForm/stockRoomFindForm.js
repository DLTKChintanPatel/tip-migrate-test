// LINT_TAG F688E58FE3FAD114FE69E8CB49C0D533DBA822BE18E15204C154A502AE7F2450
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