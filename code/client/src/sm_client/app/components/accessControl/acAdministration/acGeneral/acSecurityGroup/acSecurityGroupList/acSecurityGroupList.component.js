// LINT_TAG 13B625F1B1C21364057B9FBB25FF5AE916AAF2420E4BD1350C868B73D3D4B277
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