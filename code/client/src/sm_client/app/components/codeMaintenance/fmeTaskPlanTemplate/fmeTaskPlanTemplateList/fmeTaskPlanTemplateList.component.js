// LINT_TAG 1296B05BC5F88D942F500C7D805436985D5381A2E54E909A760F43B018ECC1CD
'use strict';

import template from './fmeTaskPlanTemplateList.html!text';
import controller from './fmeTaskPlanTemplateList.controller';

let fmeTaskPlanTemplateListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default fmeTaskPlanTemplateListComponent;