'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import ipCreateFormComponent from './ipCreateForm.component';

let ipCreateFormModule = angular.module('ipcreateform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipipcreateform', ipCreateFormComponent);

export default ipCreateFormModule;