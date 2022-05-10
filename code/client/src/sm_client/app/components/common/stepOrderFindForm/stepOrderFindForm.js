// LINT_TAG A1934CB3CFDE48371A95BF0AB2149A648BC4AAE4CEC8538D8218C6DB5402541F
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import stepOrderFindFormComponent from './stepOrderFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';

let stepOrderFindFormModule = angular.module('steporderfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipsteporderfindform', stepOrderFindFormComponent);

export default stepOrderFindFormModule;