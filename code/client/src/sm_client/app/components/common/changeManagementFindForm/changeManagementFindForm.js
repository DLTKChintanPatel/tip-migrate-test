// LINT_TAG 83653008DB1C0D01980C74952A571EAE928A60FB534490ECA36FB4CD7779F5A5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import changeManagementFindFormComponent from './changeManagementFindForm.component';

let changeManagementFindFormModule = angular.module('changemanagementfindform', [
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
    .directive('tipchangemanagementfindform', changeManagementFindFormComponent);

export default changeManagementFindFormModule;