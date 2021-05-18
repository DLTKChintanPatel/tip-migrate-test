// LINT_TAG ED3D488D5C7D0F4F72A5EEB0CC43E24107FBC3C594F75BB945B2E1839EC48263
'use strict';

import angular from 'angular';
import 'angular-ui-router';
import failureModeEffectsModuleComponent from './failureModeEffectsModule.component';

let failureModeEffectsModule = angular.module('failureModeEffectsModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
    .directive('advproductqualitymodule', failureModeEffectsModuleComponent);

export default failureModeEffectsModule;