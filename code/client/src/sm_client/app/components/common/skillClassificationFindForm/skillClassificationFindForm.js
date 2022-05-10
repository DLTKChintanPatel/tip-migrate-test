'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import skillClassificationFindFormComponent from './skillClassificationFindForm.component';
import TipAdminUIDrawer from '../adminUiDrawer/adminUiDrawer';
import TipqaUi from '../tipqaui/tipqaUi';

let skillClassificationFindFormModule = angular.module('skillclassificationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipskillclassificationfindform', skillClassificationFindFormComponent);

export default skillClassificationFindFormModule;