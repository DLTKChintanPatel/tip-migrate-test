// LINT_TAG 2B992D3F3B39EFA0BAB084C7E11AA7B992562CFFD9AA6C910297F7BBECB73206
'use strict';

import template from './acSecurityGroupNcTypeRel.html!text';
import controller from './acSecurityGroupNcTypeRel.controller';

let acSecurityGroupNcTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupNcTypeRelComponent;