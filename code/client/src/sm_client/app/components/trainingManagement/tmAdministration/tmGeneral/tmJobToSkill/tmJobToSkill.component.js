// LINT_TAG C23DC0B72B64CDE664B66646C937C3196A99FF476C221E17E81EF477D9593D6
'use strict';
import template from './tmJobToSkill.html-modified.js';
import controller from './tmJobToSkillState.controller';

let tmJobToSkillComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmJobToSkillComponent;