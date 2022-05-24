// LINT_TAG BA04D162D13A4AF30712ACDC6F07B18FC956A5E5ACB297CB7B1557718C4B3ABA
'use strict';

import template from './tmSkillLevelByPersonnel.html-modified.js';
import controller from './tmSkillLevelByPersonnel.controller';

let tmSkillLevelByPersonnelComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default tmSkillLevelByPersonnelComponent;
