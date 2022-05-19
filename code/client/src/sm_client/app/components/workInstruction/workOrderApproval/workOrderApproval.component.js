'use strict';
import template from './workOrderApproval.html-modified.js';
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
