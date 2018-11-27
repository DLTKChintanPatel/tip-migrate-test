// LINT_TAG A6116B20A0040CDBC9C166CAB9223AEFEC12D93A7D66DA9B0B6709935B7C2CF1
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