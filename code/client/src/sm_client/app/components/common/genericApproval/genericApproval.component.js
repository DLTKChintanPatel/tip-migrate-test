// LINT_TAG 27F5F0206BEBB8C88E33A1304389495074B3AA3DFF879D0806949B4762A62EC3
'use strict';
import template from './genericApproval.html!text';
import controller from './genericApproval.controller';

let gaApprovalsComponent = function() {
    return {
        template,
        controller,
        "restrict":     'E',
        "controllerAs": 'vm',
        "scope":        {
            "planItem":           '@',
            "planNumber":         '=',
            "planRevision":       '=',
            "businessUnit":       '=',
            "itemValue":          '=',
            "parentObject":       '=',
            "specInstSn":         '=',
            "revision":           '=',
            "planApprovalStatus": '=',
            "planApprovalType":   '='
        },
        "bindToController": true
    };
};

export default gaApprovalsComponent;