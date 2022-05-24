// LINT_TAG E1494C46B7B2DB8A4878F0B0964BA6E0F6F735EBE46E991179C7C58643C8CE1A
'use strict';

import template from './materialAllocation.html-modified.js';
import controller from './materialAllocation.controller';

let materialAllocationComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default materialAllocationComponent;
