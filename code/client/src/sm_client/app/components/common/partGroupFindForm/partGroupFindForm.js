'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import partGroupFindFormComponent from './partGroupFindForm.component';

let partGroupFindFormModule = angular.module('partgroupfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tippartgroupfindform', partGroupFindFormComponent);

export default partGroupFindFormModule;