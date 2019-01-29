'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import assetClasificationFindFormComponent from './assetClasificationFindForm.component';
import infoDrilldownForm from '../../common/infoDrilldownForm/infoDrilldownForm';

let assetClassifictaionFindFormModule = angular.module('tipfassetClassifictaionfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'infodrilldownform'
])
    .directive('tipassetClasificationfindform', assetClasificationFindFormComponent);

export default assetClassifictaionFindFormModule;