// LINT_TAG A5B04DE018848C0EFDE04CD0AC687D8AA63EA4C986653F54F7B310AC68716FA4
'use strict';

import template from './acSecurityGroupGtTypeRel.html-modified.js';
import controller from './acSecurityGroupGtTypeRel.controller';

let acSecurityGroupGtTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupGtTypeRelComponent;