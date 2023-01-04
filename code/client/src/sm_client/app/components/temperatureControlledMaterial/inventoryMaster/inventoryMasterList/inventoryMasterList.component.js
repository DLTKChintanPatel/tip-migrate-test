// LINT_TAG 42F0EA621B4D2B7358416B11BEC67E2A6E3209AD7044800D4C76D6CFE4B74CA9
'use strict';
import template from './inventoryMasterList.html-modified.js';
import controller from './inventoryMasterList.controller';

let inventoryMasterListComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default inventoryMasterListComponent;
