// LINT_TAG 406C032A5A9DD4E37DEDCC01B02D5A0009BDB7D441EB46F78CBD31A29AD3196B
'use strict';

import template from './sfeWorkOrderPriorityList.html!text';
import controller from './sfeWorkOrderPriorityList.controller';

let sfeWorkOrderPriorityListComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default sfeWorkOrderPriorityListComponent;
