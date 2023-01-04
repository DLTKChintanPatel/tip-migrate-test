'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import productGroupFindFormComponent from './productGroupFindForm.component';

let productGroupFindFormModule = angular.module('productgroupfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipproductgroupfindform', productGroupFindFormComponent);

export default productGroupFindFormModule;