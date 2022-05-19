// LINT_TAG 52039FEFDC7B21FF8C79F60B571F9BC6D5343AF72B566087D1B17EA4729A6CFE
'use strict';
import template from './allocationStatus.html-modified.js';
import controller from './allocationStatusState.controller';

let allocationStatusComponent = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default allocationStatusComponent;
