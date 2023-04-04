// LINT_TAG 6B1EBC46279EB9A61D6BD43839E6474DCE2362E15D20C2000B05B32A6E8314A4
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import fedSupllyClassificationFindFormComponent from './fedSupllyClassificationFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let fedSupllyClassificationFindFormModule = angular.module('tipffedsupllyclassificationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipffedsupllyclassificationfindform', fedSupllyClassificationFindFormComponent);

export default fedSupllyClassificationFindFormModule;