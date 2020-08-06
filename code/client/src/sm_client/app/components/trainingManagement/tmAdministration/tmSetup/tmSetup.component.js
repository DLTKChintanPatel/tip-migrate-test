// LINT_TAG DC717ABDFC64C81F7522D5903694E9004CEA8E10343448DC02085896CED22F2E
'use strict';
import template from './tmSetup.html!text';
import controller from './tmSetup.controller';

let tmSetupComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tmSetupComponent;