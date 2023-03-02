// LINT_TAG E450B3FF395F797CBDE1E15E25191957981A6C3DB06C9F60461A5C5DBC003D70
'use strict';
import template from './RIInventoryMaster.html-modified.js';
import controller from './RIInventoryMaster.controller';

let RIInventoryMasterComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {
            parentscope: '=',
            okfunction: '@',
            cancelfunction: '@'
        },
        bindToController: true
    };
};

export default RIInventoryMasterComponent;
