// LINT_TAG 2A9275D46D924510DFBEB9C4C622658D9023D12E07B7BD4B589632002DBF4395
'use strict';
import template from './assetRepairFormView.html!text';
import controller from './assetRepairFormView.controller';

let assetRepairFormViewComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default assetRepairFormViewComponent;
