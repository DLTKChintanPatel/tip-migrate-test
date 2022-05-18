// LINT_TAG 616A3DC5566FB4AE0886D1A0E3EFD385CB403331D0CA714D05E4A6B7F0786309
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
            "planItem":            '@',
            "planNumber":          '=',
            "planRevision":        '=',
            "businessUnit":        '=',
            "itemValue":           '=',
            "parentObject":        '=',
            "specInstSn":          '=',
            "revision":            '=',
            "planApprovalStatus":  '=',
            "planApprovalType":    '=',
            "viewOnly":            '=',
            "fromMdWorkOrder":     '=',
            "fromWorkInstruction": '=',
        },
        "bindToController": true
    };
};

export default gaApprovalsComponent;