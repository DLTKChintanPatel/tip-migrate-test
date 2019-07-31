// LINT_TAG 818C4BF85C728EDACFDC86CCE1FD530BBF6C9719A2D791DED80E271C0DD04AE7
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import stepOrderFindFormComponent from './stepOrderFindForm.component';
import TipAdminUIDrawer from '../../common/adminUiDrawer/adminUiDrawer';
import TipqaUi from '../../common/tipqaUi/tipqaUi';

let stepOrderFindFormModule = angular.module('steporderfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipsteporderfindform', stepOrderFindFormComponent);

export default stepOrderFindFormModule;