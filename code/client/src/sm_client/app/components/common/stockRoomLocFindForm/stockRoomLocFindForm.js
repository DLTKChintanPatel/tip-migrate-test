// LINT_TAG BDF1504B0B017E6CBD32FB44F925E3B5B7034C29655D23ADD1E842A9ABDE9AAF
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import stockRoomLocFindFormComponent from './stockRoomLocFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let stockRoomLocFindFormModule = angular.module('stockroomlocfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipstockroomlocfindform', stockRoomLocFindFormComponent);

export default stockRoomLocFindFormModule;