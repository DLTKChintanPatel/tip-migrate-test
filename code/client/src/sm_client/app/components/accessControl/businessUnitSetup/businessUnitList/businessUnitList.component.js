// LINT_TAG FEFBE6AF7A7FD772BEC45F1ABFE31276EA37FECC572F87734B4D1EA4DB65EE92
'use strict';
import template from './businessUnitList.html!text';
import controller from './businessUnitList.controller';

let businessUnitListComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default businessUnitListComponent;