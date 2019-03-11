// LINT_TAG E7D2F2C7DD1AE12B00B1CF61087DDFB008DA616C8E4A6BBF064AEB6CA201DA7A
'use strict';
import angular from 'angular';
import 'angular-ui';
import 'angular-ui-router';
import 'angular-sanitize';
import 'angular-ui-sortable';
import template from './auditFindForm.html!text';
import controller from './auditFindForm.controller';

let auditFindFormComponent = function () {
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {
            lang: '=',
            fieldname: '=',
            pagescope: '=',

        },
        bindToController: true
    };
};

export default auditFindFormComponent;
