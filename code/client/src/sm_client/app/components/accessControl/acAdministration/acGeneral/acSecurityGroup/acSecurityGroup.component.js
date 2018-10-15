// LINT_TAG F8DB3D3794726021270D32D7C224F534F2F34FDE81B9AABDB0A7CAE2FFD97C8B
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