// LINT_TAG C3A78F5231F1127FE5432E906B22445B8F43EBF218C3F2E0313C9766F5F0BDB3
'use strict';
import template from './menuItemAccess.html!text';
import controller from './menuItemAccessState.controller';

let menuItemAccessComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default menuItemAccessComponent;