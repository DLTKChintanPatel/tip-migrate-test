'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'DevExpress';
import Grid from '../../grid/grid';
import loginIdFindFormComponent from './loginIdFindForm.component';

let loginIdFindFormModule = angular.module('loginidfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tiploginidfindform', loginIdFindFormComponent);

export default loginIdFindFormModule;