// LINT_TAG 7D15A0F52E0EFB8E11EDC0C9FA7361B5496A681AB7F221529C26BF40400E3D7F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import personnelIdFindFormComponent from './personnelIdFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let personnelIdFindFormModule = angular.module('personnelidfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tippersonnelidfindform', personnelIdFindFormComponent);

export default personnelIdFindFormModule;