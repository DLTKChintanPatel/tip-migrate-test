'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import * as jQuery from 'jquery';
import * as Globalize from 'jquery/globalize';
import * as dx from 'devextreme/dist/js/dx.all';
import Grid from '../../grid/grid';
import personnelToSkillRelPromptComponent from './personnelToSkillRelPrompt.component';


let personnelToSkillRelPromptModule = angular.module('personneltoskillrelprompt', [
    'ui.router', 'ui.bootstrap', 'app.common', 'ui.sortable', 'attachmentBar', 'documentBar'
])
.directive('tippersonneltoskillrelprompt', personnelToSkillRelPromptComponent);

export default personnelToSkillRelPromptModule;