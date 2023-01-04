// LINT_TAG 542B4D6867E2060D4CAE26C1AD196CABB36FE8C500E05EB7BE5E7F615D13C12C
'use strict';
import template from './dmHeaderPage.html-modified.js';
import controller from './dmHeaderPageState.controller';

let dmHeaderPageComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default dmHeaderPageComponent;
