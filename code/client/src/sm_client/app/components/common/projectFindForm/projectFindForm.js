'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import projectFindFormComponent from './projectFindForm.component';
import documentBar from '../../documentBar/documentBar'
let projectFindFormModule = angular.module('projectfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', documentBar.name
])
.directive('tipprojectfindform', projectFindFormComponent);

export default projectFindFormModule;