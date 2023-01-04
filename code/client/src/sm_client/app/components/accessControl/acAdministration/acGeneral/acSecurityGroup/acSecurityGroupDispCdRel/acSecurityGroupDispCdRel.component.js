// LINT_TAG 30421125B0EF005B4890CDD1390D72A3B28661A100A7CD10E359AECD3FB169C8
'use strict';

import template from './acSecurityGroupDispCdRel.html-modified.js';
import controller from './acSecurityGroupDispCdRel.controller';

let acSecurityGroupDispCdRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupDispCdRelComponent;