// LINT_TAG 3613AA9057A253C3BCED1BF1415F07A55CDE3F22B784B3044E5DA8C47553CE32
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