// LINT_TAG A8274ED75D7076BA87908C67637F07DED15969F756EA740462DFC052C52823F3
'use strict';
import template from './specificCriteriaDetail.html-modified.js';
import controller from './specificCriteriaDetail.controller';

let specificCriteriaDetailComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "onContentReady":	"&"
        },
        "bindToController": true
    };
};

export default specificCriteriaDetailComponent;
