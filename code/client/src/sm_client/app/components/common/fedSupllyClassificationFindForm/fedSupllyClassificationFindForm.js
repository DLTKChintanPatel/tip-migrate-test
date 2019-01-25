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