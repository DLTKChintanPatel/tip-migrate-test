// LINT_TAG CEF18C2FCEECF068E0413137180D9C564FAFCD3D8DCA849311E0736C15D93039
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