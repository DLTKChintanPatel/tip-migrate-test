// LINT_TAG 3C577391E97692311D88145231293DD78D3FBEB170222517168B351C7BC36041
'use strict';
import template from './contractToProgramRelation.html!text';
import controller from './contractToProgramRelationState.controller';

let contractToProgramRelationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default contractToProgramRelationComponent;