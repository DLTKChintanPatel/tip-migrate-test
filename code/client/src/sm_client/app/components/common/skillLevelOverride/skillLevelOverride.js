// LINT_TAG E1145554C0960C624E6A5F82DC1C534E88A9EE0F46A12542649A57253D2276F5
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import 'angular-sanitize';
import skillLevelOverrideComponent from './SkillLevelOverride.component';

let skillLevelOverride = angular.module('SkillLevelOverrideModal', [
    'ui.router', 'dx', 'ngSanitize', 'app.common', 'grid'
])
    .directive('tipskillleveloverridemodal', skillLevelOverrideComponent);

export default skillLevelOverride;
