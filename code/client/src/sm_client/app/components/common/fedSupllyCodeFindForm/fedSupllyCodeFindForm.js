// LINT_TAG 41DD9CC579A2FC22050458B75FD8FA5F52A2130B1D2C2B72D8486750765F5B98
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import fedSupplyCodeFindFormComponent from './fedSupplyCodeFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let fedSupplyCodeFindFormModule = angular.module('tipfedsupplycodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipfedsupplycodefindform', fedSupplyCodeFindFormComponent);

export default fedSupplyCodeFindFormModule;