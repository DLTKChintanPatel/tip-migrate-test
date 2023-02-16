// LINT_TAG C30627A303650768BCF16391AECAC54521BD5A3A2769B796857279236DCA1CC0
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
            "planItem":                     '@',
            "planNumber":                   '=',
            "planRevision":                 '=',
            "businessUnit":                 '=',
            "itemValue":                    '=',
            "parentObject":                 '=',
            "specInstSn":                   '=',
            "revision":                     '=',
            "planApprovalStatus":           '=',
            "planApprovalType":             '=',
            "viewOnly":                     '=',
            "fromMdWorkOrder":              '=',
            "shouldValidateOperationSteps": '=',
        },
        "bindToController": true
    };
};

export default gaApprovalsComponent;