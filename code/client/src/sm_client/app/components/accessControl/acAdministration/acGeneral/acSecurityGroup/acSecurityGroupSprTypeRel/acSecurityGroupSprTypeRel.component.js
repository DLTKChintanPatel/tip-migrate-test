// LINT_TAG A6CF8510EFBF711F87837A1ECAD607D32665DF0B2DB85617EC3E05E57205741
'use strict';

import template from './acSecurityGroupSprTypeRel.html-modified.js';
import controller from './acSecurityGroupSprTypeRel.controller';

let acSecurityGroupSprTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupSprTypeRelComponent;