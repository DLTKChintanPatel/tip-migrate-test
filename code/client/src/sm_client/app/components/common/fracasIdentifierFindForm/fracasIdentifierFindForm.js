// LINT_TAG 3E626AB90F5019D4639DBC8D2188CF4BA25DF397EDA4B85877359A1C2E3D156A
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import fracasIdentifierFindFormComponent from './fracasIdentifierFindForm.component';

let fracasIdentifierFindFormModule = angular.module('fracasidentifierfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipfracasidentifierfindform', fracasIdentifierFindFormComponent);

export default fracasIdentifierFindFormModule;