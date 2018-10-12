// LINT_TAG A06A52B888DAC70124A06C6B19461E3D72CB0FE0C2605B8232ECDC0B0D3DD6D5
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