// LINT_TAG 60E364C96C78D0125645D578DCA0937CDDDD53FC6C6B19E39B325EC8E6125ECD
'use strict';
import template from './caVoid.html-modified.js';
import controller from './caVoidState.controller';

let CaVoidComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default CaVoidComponent;