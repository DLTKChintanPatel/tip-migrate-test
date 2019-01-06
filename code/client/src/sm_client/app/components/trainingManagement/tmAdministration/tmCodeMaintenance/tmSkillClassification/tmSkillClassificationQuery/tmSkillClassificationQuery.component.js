// LINT_TAG B402035B86E95FD2825DACDE48ECA0DDBAB3DAEE98197A8E13117A1E3F4E4B37
'use strict';
import template from './tmSkillClassificationQuery.html!text';
import controller from './tmSkillClassificationQuery.controller';

let tmSkillClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillClassificationQueryComponent;
