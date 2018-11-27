// LINT_TAG B215463A298E9F66DBBC293851438CDF02126C76E57DE30934B55CB8D46638E9
'use strict';
import template from './ncTypeSetup.html!text';
import controller from './ncTypeSetupState.controller';

let ncTypeSetupComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncTypeSetupComponent;