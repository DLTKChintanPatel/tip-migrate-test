// LINT_TAG 17C3A5642CD93E5AA589B1A00B7CE4B8C225BD2589F3C6638375AFA270ADB3D2
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import exportClassificationFindFormComponent from './exportClassificationFindForm.component';

let exportClassificationFindFormModule = angular.module('exportclassificationfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
    .directive('tipexportclassificationfindform', exportClassificationFindFormComponent);

export default exportClassificationFindFormModule;