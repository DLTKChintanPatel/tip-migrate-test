// LINT_TAG 60222010F79CF5753FE9ECE17DF94D6AD9FC6024F56EDDD5D082EC79A3FE5EC4
'use strict';

import template from './genericNotificationTemplate.html!text';
import controller from './genericNotificationTemplate.controller';

let genericNotificationTemplateComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            'templateList':                  '<',
            'readOnly':                      '<',
            'insertFieldList':               '<',
            'checkIfTemplateAlreadyRelated': '<',
            'deleteTemplateFromDb':          '<',
            'saveTemplateInDb':              '<',
        },
        "bindToController": true
    };
};

export default genericNotificationTemplateComponent;