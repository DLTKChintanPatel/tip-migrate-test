// LINT_TAG D2DD9A9F35C9A74B9559B1A0578D7DE3EA953CC09651840616F858DF25D51265
'use strict';

import template from './acSecurityGroupList.html!text';
import controller from './acSecurityGroupList.controller';

let acSecurityGroupListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupListComponent;