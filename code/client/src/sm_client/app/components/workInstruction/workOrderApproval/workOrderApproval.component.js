'use strict';
import template from './workOrderApproval.html!text';
import controller from './workOrderApproval.controller';

let workOrderApproval = function(){
    return {
        template,
        controller,
        restrict: 'E',
        controllerAs: 'vm',
        scope: {},
        bindToController: true
    };
};

export default workOrderApproval;
