// LINT_TAG 99C3C694082017730E21D8888B9E2FF4DE8284424B5559A1A5CB8892E6297F21
'use strict';

import template from './cmTypeComments.html-modified.js';
import controller from './cmTypeComments.controller';

let cmTypeCommentsComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmTypeCommentsComponent;