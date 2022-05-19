// LINT_TAG 13A612360D77C07AAD49CE661316C2C9B343419EDE0CE40EF16941F947A80A7
'use strict';
import template from './rskVoid.html-modified.js';
import controller from './rskVoidState.controller';

let RSKVoidComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default RSKVoidComponent;