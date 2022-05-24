'use strict';

import template from './operationCodeSkillLevelRelation.html-modified.js';
import controller from './operationCodeSkillLevelRelation.controller';

let operationCodeSkillLevelRelationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default operationCodeSkillLevelRelationComponent;
