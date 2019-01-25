// LINT_TAG 425CD0664234148DDCE8ADA82AEA62C20FFCEBD1CD3B782DF30C033FAB53E455
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import fedSupllyClassificationFindFormComponent from './fedSupllyClassificationFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let fedSupllyClassificationFindFormModule = angular.module('tipffedsupllyclassificationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipffedsupllyclassificationfindform', fedSupllyClassificationFindFormComponent);

export default fedSupllyClassificationFindFormModule;