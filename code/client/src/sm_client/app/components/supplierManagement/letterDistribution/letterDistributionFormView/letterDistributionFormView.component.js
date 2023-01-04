// LINT_TAG CA7088052BBA5BCC9E7C6226A93E8B16ECA8B343B53B4196AADCB83182F3881E
'use strict';
import template from './letterDistributionFormView.html-modified.js';
import controller from './letterDistributionFormView.controller';

let letterDistributionFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default letterDistributionFormViewComponent;