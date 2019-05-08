// LINT_TAG FB525C200FC6CF6E705DD7BA03F8D81EA09E0A4253AF37860A1DB247FD49552C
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
            "planApprovalType":   '=',
            "viewOnly":           '='
        },
        "bindToController": true
    };
};

export default gaApprovalsComponent;