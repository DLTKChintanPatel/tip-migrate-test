// LINT_TAG 10AD5F5481CF34493BE15A34FBF6E9963D7098D5E5AD2F3E057EC9F41305BDA9
'use strict';
import angular from 'angular';
import 'angular-ui-router';
import gageAndToolModuleComponent from './gageAndToolModule.component';

let gageAndToolModule = angular.module('gageAndToolModule', [
    'ui.router', 'ui.bootstrap', 'ui.sortable'
])
.directive('gageandtoolmodule', gageAndToolModuleComponent);

export default gageAndToolModule;