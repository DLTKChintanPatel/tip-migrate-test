// LINT_TAG FE4A5B21172C2BC1DEA2872047240A4AA180D620807FF15F11910B243C94A334
'use strict';
import template from './subscriptionIdentifierFormView.html-modified.js';
import controller from './subscriptionIdentifierFormView.controller';

let subscriptionIdentifierFormViewComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default subscriptionIdentifierFormViewComponent;
