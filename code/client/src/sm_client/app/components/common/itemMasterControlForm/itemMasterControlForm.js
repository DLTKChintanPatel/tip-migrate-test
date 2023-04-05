'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
// import * as dx from 'devextreme/dist/js/dx.all';
// import Grid from '../../grid/grid';
import itemMasterControlFormComponent from './itemMasterControlForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let itemMasterControlFormModule = angular.module('itemmastercontrolform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
.directive('tipitemmastercontrolform', itemMasterControlFormComponent);

export default itemMasterControlFormModule;