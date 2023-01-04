// LINT_TAG 9F21554835E857F3FDBCC73FB1C677B64B9CEF23076B9F03022BEE984C93C6A9
'use strict';
import template from './cmList.html-modified.js';
import controller from './cmList.controller';

let cmListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmListComponent;