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