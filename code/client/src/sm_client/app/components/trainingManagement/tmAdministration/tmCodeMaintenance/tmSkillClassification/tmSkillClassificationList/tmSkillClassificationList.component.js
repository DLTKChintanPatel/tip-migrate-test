// LINT_TAG 6B8EFACFA20D3FC746323A86EBF3D591DDA8FEE22B4CF88682BC06C9C7B183F0
'use strict';
import template from './tmSkillClassificationList.html!text';
import controller from './tmSkillClassificationList.controller';

let tmSkillClassificationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillClassificationListComponent;

