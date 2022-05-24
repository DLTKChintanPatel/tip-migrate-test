'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import manufacturerFindFormComponent from './manufacturerFindForm.component';

let manufacturerFindFormModule = angular.module('manufacturerfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipmanufacturerfindform', manufacturerFindFormComponent);

export default manufacturerFindFormModule;