'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import processCodeFindFormComponent from './processCodeFindForm.component';

let processCodeFindFormModule = angular.module('processcodefindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipprocesscodefindform', processCodeFindFormComponent);

export default processCodeFindFormModule;