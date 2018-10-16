// LINT_TAG 3645A5B7AC3C8215AEE100EDF57336608A9BC90B5EEE43BB62BF36E949B2D5A8
'use strict';
import template from './acSecurityGroup.html!text';
import controller from './acSecurityGroupState.controller';

let acSecurityGroupComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default acSecurityGroupComponent;