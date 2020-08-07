// LINT_TAG 981CA24692144856ECCB759E9F25B69A491B173C22627D2864E88FC26EE262E0
'use strict';
import template from './riLabel.html!text';
import controller from './riLabel.controller';

let riLabelComponent = function () {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "parentscope":    '=',
            "okfunction":     '@',
            "cancelfunction": '@'
        },
        "bindToController": true
    };
};

export default riLabelComponent;
