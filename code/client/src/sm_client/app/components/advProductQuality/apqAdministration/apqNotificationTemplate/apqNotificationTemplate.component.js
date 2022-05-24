// LINT_TAG FF780DF8D35FA2498ED172EA1FC6533EC7C0F6F508745A5452CCD9F04E8068C
'use strict';
import template from './apqNotificationTemplate.html-modified.js';
import controller from './apqNotificationTemplate.controller';

const apqNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":         'E',
        "controllerAs":     'vm',
        "scope":            {},
        "bindToController": true
    };
};

export default apqNotificationTemplateComponent;