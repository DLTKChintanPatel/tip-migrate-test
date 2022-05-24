// LINT_TAG 7BDF60073717284828FDCB075B2A21C5540B96D958C3976DB013B91CA87DCC23
'use strict';
import template from './genericApproval.html-modified.js';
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
            "viewOnly":           '=',
            "fromMdWorkOrder":    '=',
        },
        "bindToController": true
    };
};

export default gaApprovalsComponent;