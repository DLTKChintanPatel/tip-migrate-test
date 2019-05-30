// LINT_TAG 49D7B0DBA8B0EE3C8FC6EB590CCCAAF4A5C042BEBA1856B4B2AE5091F582DB71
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

let alternatePartFindFormModule = angular.module('alternatepartfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'manufacturerfindform', 'infodrilldownform'
])
    .directive('tipalternatepartfindform', alternatePartFindFormComponent);

export default alternatePartFindFormModule;