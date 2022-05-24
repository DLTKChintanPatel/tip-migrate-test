'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import inspectionSkillLevelFindFormComponent from './inspectionSkillLevelFindForm.component';

let inspectionSkillLevelFindFormModule = angular.module('inspectionskilllevelfindform', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tipinspectionskilllevelfindform', inspectionSkillLevelFindFormComponent);

export default inspectionSkillLevelFindFormModule;