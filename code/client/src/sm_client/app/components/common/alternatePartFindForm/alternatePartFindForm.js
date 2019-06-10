// LINT_TAG 93DB1F335D41F941EB9E80B5B422D90BAE7E2946B5B30F8C4042A41D412F3421
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import alternatePartFindFormComponent from './alternatePartFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import ManufacturerFindForm from '../../common/manufacturerFindForm/manufacturerFindForm';
import partNumberFindFormComponent from '../../common/partNumberFindForm/partNumberFindForm';

let alternatePartFindFormModule = angular.module('alternatepartfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'manufacturerfindform', 'infodrilldownform', partNumberFindFormComponent.name
])
    .directive('tipalternatepartfindform', alternatePartFindFormComponent);

export default alternatePartFindFormModule;