// LINT_TAG 9DD395D2579D2F674BF27EE466D4DB332AA8A88B6C1C3AFEAFA09E335C483C5B
'use strict';
import template from './dmHeaderPageList.html-modified.js';
import controller from './dmHeaderPageList.controller';

let dmHeaderPageListComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default dmHeaderPageListComponent;
