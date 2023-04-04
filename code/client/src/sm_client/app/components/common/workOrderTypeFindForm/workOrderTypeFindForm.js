// LINT_TAG A5FBB228418A51190B8E0C96C97413AB80F3D06694BDC6EC28011568A16BC50F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import workOrderTypeFindFormComponent from './workOrderTypeFindForm.component';
import infoDrilldownForm from '../infoDrilldownForm/infoDrilldownForm';

let workOrderTypeFindFormModule = angular.module('workordertypefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipworkordertypefindform', workOrderTypeFindFormComponent);

export default workOrderTypeFindFormModule;