// LINT_TAG 96B289054226F3E8511B70A6AA26FB40198788642E6A50713015AF9A82BBE798
'use strict';
import template from './factoryToDispositionRelation.html!text';
import controller from './factoryToDispositionRelationState.controller';

let factoryToDispositionRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default factoryToDispositionRelationComponent;