// LINT_TAG B9970794131A1B360A75E9194CCB8DEE5519655FCA8F78B15E1C49937F448461
'use strict';
import template from './projectToProgramRelation.html-modified.js';
import controller from './projectToProgramRelationState.controller';

let projectToProgramRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default projectToProgramRelationComponent;