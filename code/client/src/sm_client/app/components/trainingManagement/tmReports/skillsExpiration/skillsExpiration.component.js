// LINT_TAG 99999D1010AE4AAC6685F795215782CA0BC9889912B5217639855FCCFAE777A0
'use strict';
import template from './skillsExpiration.html!text';
import controller from './skillsExpiration.controller';

let skillsExpirationComponent = function () {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default skillsExpirationComponent;
