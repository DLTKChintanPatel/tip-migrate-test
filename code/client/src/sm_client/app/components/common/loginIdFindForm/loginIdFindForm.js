// LINT_TAG 2DD93FC3D58E41ED22B42FAB0BC15451301670D67E78F7FEDE3217F5704743B9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import loginIdFindFormComponent from './loginIdFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let loginIdFindFormModule = angular.module('loginidfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', infoDrilldownForm.name
])
    .directive('tiploginidfindform', loginIdFindFormComponent);

export default loginIdFindFormModule;