// LINT_TAG 65443CF163582EA9FC379F15679826459EA556287092C4A4C544EDCDF8F6CA8D
'use strict';
import template from './cmNotificationTemplate.html-modified.js';
import controller from './cmNotificationTemplate.controller';

const cmNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default cmNotificationTemplateComponent;