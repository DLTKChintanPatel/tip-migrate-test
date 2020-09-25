// LINT_TAG F5A30FDAFE51C54AE3A2A31866AECAB19E8213B4226165DB22BB8631B7B1E619
'use strict';
import template from './apqVoid.html!text';
import controller from './apqVoidState.controller';

let APQVoidComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default APQVoidComponent;