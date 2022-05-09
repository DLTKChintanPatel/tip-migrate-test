'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import memoTextFindFormComponent from './memoTextFindForm.component';
import ZoomMemoForm from '../zoomMemoForm/zoomMemoForm';

let memoTextFindFormModule = angular.module('memotextfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar', 'zoommemoform'
])
.directive('tipmemotextfindform', memoTextFindFormComponent);

export default memoTextFindFormModule;