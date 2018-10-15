// LINT_TAG FB585FAD97DC2655A2E1E2CC6D112F0021607AC0C3F89B00D33F61ECE93F6FF8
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