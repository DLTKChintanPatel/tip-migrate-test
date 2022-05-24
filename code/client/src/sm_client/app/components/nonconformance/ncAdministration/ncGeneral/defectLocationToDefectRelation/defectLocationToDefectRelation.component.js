// LINT_TAG 6282868A9760CB25C7DE6C309C6030FD32B59C8D74D3EEE778A9115517BB2EFC
'use strict';
import template from './defectLocationToDefectRelation.html-modified.js';
import controller from './defectLocationToDefectRelationState.controller';

let defectLocationToDefectRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default defectLocationToDefectRelationComponent;