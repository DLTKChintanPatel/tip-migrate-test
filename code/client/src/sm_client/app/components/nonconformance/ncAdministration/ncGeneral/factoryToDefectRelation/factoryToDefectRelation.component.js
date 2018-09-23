// LINT_TAG 4FDDE06B4EEA4B72F9BFE8CFB96DB87BBB00B4D1B9D844752161DC248A3ECEE0
'use strict';
import template from './factoryToDefectRelation.html!text';
import controller from './factoryToDefectRelationState.controller';

let factoryToDefectRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default factoryToDefectRelationComponent;