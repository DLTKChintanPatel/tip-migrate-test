// LINT_TAG 292C7BCF90BA70BBABEDC285E89499267DA685A0DC9E36C83954CB96F8CA213C
'use strict';

import template from './acSecurityGroupLoginId.html!text';
import controller from './acSecurityGroupLoginId.controller';

let acSecurityGroupLoginIdComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupLoginIdComponent;