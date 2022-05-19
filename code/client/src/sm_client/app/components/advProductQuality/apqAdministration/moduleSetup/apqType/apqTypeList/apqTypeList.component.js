// LINT_TAG 68E4EF6B3BB31D8DA0E225D4073D883477B7CCD5E60BFABC2DFEF4EA1C14EDA1
'use strict';

import template from './apqTypeList.html-modified.js';
import controller from './apqTypeList.controller';

let apqTypeListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqTypeListComponent;