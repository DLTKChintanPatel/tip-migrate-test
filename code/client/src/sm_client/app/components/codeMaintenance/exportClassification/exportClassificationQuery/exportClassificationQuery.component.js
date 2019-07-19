// LINT_TAG B7F3B94848B949F0D61FAF5E65FE4633ADB1C8BCD850F9CE3A61438BCB623D
'use strict';
import template from './exportClassificationQuery.html!text';
import controller from './exportClassificationQuery.controller';

let exportClassificationQueryComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default exportClassificationQueryComponent;
