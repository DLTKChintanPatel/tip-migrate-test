// LINT_TAG 8807AD238F72B28FCC1B8AE4BDCE621F99A348EB2C7A67CC8905CD83CAB39A3A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import commonCriteriaFindFormComponent from './commonCriteriaFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaui/tipqaUi';
import messageDialogBox from '../../messageDialogBox/messageDialogBox';

let commonCriteriaFindFormModule = angular.module('commoncriteriafindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar',
    messageDialogBox.name
])
    .directive('tipcommoncriteriafindform', commonCriteriaFindFormComponent);

export default commonCriteriaFindFormModule;