// LINT_TAG 9CED240AFE7ABD8B52EA6C53776389AB25E44A59DC7CE609C5E32B416F069CCB
'use strict';

import 'angular-ui-router';
import 'angular-sanitize';
import angular from 'angular';
import consumableItemFindFormComponent from './consumableItemFindForm.component';

let consumableItemFindFormModule = angular.module('consumableitemfindform', [
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar',
])
    .directive('tipconsumableitemfindform', consumableItemFindFormComponent);

export default consumableItemFindFormModule;