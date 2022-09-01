'use strict';

import template from '../ncTypeSetupApprovalGroup.html-modified.js';
import controller from './ncTypeSetupApprovalGroup.controller';

let ncTypeSetupApprovalGroupComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default ncTypeSetupApprovalGroupComponent;