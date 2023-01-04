// LINT_TAG 828AE3D60E04054B7B1C8A59BB61551FBEC986B54F3B38C6415C919DEFCD9A2E
'use strict';

import template from './acSecurityGroupDmTypeRel.html-modified.js';
import controller from './acSecurityGroupDmTypeRel.controller';

let acSecurityGroupDmTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupDmTypeRelComponent;