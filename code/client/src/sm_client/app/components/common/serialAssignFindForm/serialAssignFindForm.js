'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import serialAssignFindFormComponent from './serialAssignFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import partNumberFindForm from '../partNumberFindForm/partNumberFindForm';
import workOrderFindForm from '../workOrderFindForm/workOrderFindForm';

let serialAssignFindFormModule = angular.module( 'serialassignfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar',
    'documentBar', 'partnumberfindform', 'workorderfindform'
] )
    .directive( 'tipserialassignfindform', serialAssignFindFormComponent );

export default serialAssignFindFormModule;