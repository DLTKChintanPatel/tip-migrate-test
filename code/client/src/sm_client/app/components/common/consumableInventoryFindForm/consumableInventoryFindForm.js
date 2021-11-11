// LINT_TAG FA2572D5C2FD61CCD13FD4AEB0A96707822E9CC14C48AEBC486DECB1E390A990
'use strict';

import 'angular-ui-router';
import 'angular-sanitize';
import angular from 'angular';
import consumableInventoryFindFormComponent from './consumableInventoryFindForm.component';

let consumableInventoryFindFormModule = angular.module('consumableinventoryfindform', [
    'ui.router',
    'ui.bootstrap',
    'app.common',
    'ui.sortable',
    'attachmentBar',
    'documentBar'
])
    .directive('tipconsumableinventoryfindform', consumableInventoryFindFormComponent);

export default consumableInventoryFindFormModule;