// LINT_TAG 329F6C4A2973610979BDEDA2C0C4EF1DC7A1E7D60C42B119E9F0A8BCBA330AC3
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import failureModeEffectsModuleComponent from './failureModeEffectsModule.component';

let failureModeEffectsModule = angular.module('failureModeEffectsModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
    .directive('failuremodeeffectsmodule', failureModeEffectsModuleComponent);

export default failureModeEffectsModule;