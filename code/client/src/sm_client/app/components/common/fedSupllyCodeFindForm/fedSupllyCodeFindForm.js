// LINT_TAG 6925E9EFB53BE425530E263152A3ADEBF2C6BE34D011A3CA16B414CFD4DB1B01
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import fedSupplyCodeFindFormComponent from './fedSupllyCodeFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let fedSupplyCodeFindFormModule = angular.module('tipfedsupplycodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tipfedsupplycodefindform', fedSupplyCodeFindFormComponent);

export default fedSupplyCodeFindFormModule;