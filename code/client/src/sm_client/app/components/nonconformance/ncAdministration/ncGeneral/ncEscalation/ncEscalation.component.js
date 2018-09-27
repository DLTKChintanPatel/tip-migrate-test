// LINT_TAG F3F8E015BF83004ABEA0666747FDF205BDC5595CB0B6AC786C6604C46923B7A5
'use strict';
import template from './ncEscalation.html!text';
import controller from './ncEscalationState.controller';

let ncEscalationComponent = function(){
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default ncEscalationComponent;