// LINT_TAG BC202DE00268545643C4FA3DE0BAD2F0410E4E64F5FE19FD02CE1C91566D96AA
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import partCriticalityFindFormComponent from './partCriticalityFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let partCriticalityFindFormModule = angular.module('partcriticalityfindform', [
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
    .directive('tippartcriticalityfindform', partCriticalityFindFormComponent);

export default partCriticalityFindFormModule;