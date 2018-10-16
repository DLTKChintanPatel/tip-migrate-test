// LINT_TAG 649E4ED47159CB47BE5F01807B540BA54814EC553CFBC77531495D42A77D5813
'use strict';

import template from './acSecurityGroupAmTypeRel.html!text';
import controller from './acSecurityGroupAmTypeRel.controller';

let acSecurityGroupAmTypeRelComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupAmTypeRelComponent;