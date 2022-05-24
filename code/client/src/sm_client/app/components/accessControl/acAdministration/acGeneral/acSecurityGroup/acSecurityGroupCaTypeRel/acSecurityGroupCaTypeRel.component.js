// LINT_TAG 1F787AD57DC877D6FC0CD942BE4A290C25B40588609377BE62273BA29441BA2B
'use strict';

import template from './acSecurityGroupCaTypeRel.html-modified.js';
import controller from './acSecurityGroupCaTypeRel.controller';

let acSecurityGroupCaTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupCaTypeRelComponent;