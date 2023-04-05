// LINT_TAG 29CDFC3B6B3C205EA4DDC356860DC1D5399ADB8C386DE18AD0FC29151BE48833
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import reassigneeFindFormComponent from './reassigneeFindForm.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';
import commodityFindForm from '../commodityFindForm/commodityFindForm';
import modelNumberFindForm from '../modelNumberFindForm/modelNumberFindForm';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let reassigneeFindFormModule = angular.module('reassigneefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar',
    infoDrilldownForm.name,
    commodityFindForm.name,
    modelNumberFindForm.name,
    messageDialogBox.name
])
    .directive('tipreassigneefindform', reassigneeFindFormComponent);

export default reassigneeFindFormModule;