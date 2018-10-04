// LINT_TAG F21BF192AC3A12E0EF3DE2800C849849C91921F4B7334750FD3E4D4C9A16F200
'use strict';
import template from './subscriptionIdentifierFormView.html!text';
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
