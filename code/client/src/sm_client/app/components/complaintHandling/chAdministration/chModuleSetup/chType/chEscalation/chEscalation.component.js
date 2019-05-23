// LINT_TAG 26E00A2C9848348197CAC3938B059E8E07B8B6839497A615CBD7EC6F5D718713
'use strict';
import template from './chEscalation.html!text';
import controller from './chEscalation.controller';

let chEscalationComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default chEscalationComponent;