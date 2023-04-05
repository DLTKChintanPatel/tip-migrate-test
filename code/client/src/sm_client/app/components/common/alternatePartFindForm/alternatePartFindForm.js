// LINT_TAG F63CD6373ABFEC76D611C84229098038A4E86A6EE12BEAA619C6B52AFF06CB08
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import alternatePartFindFormComponent from './alternatePartFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';
import ManufacturerFindForm from '../../common/manufacturerFindForm/manufacturerFindForm';
import partNumberFindFormComponent from '../../common/partNumberFindForm/partNumberFindForm';

let alternatePartFindFormModule = angular.module('alternatepartfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'manufacturerfindform', infoDrilldownForm.name, partNumberFindFormComponent.name
])
    .directive('tipalternatepartfindform', alternatePartFindFormComponent);

export default alternatePartFindFormModule;