// LINT_TAG B2554FA8043E666141023F26358EE12D556F790380CB1CB8C0DAD5EE27D5DD0B
'use strict';
import template from './businessUnitRiRoutings.html!text';
import controller from './businessUnitRiRoutingsState.controller';

let businessUnitRiRoutingsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default businessUnitRiRoutingsComponent;
