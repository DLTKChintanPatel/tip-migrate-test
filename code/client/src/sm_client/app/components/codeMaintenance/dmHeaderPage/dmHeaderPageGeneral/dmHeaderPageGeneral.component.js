// LINT_TAG 14025C9C1E246A95204CC6915543DD1662530411D56D1038E1D684D73D850302
'use strict';
import template from './dmHeaderPageGeneral.html-modified.js';
import controller from './dmHeaderPageGeneral.controller';

let dmHeaderPageGeneralComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default dmHeaderPageGeneralComponent;
