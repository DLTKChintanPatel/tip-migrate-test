// LINT_TAG DA46E0D3F182DB5960A0068D3EF570E4A957B68D4AC9C7529CA82A0EDA3CE512
'use strict';
import template from './apqClosure.html!text';
import controller from './apqClosure.controller';

let apqClosureComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqClosureComponent;
