// LINT_TAG AE7CE179337EF8A74FA1EB8E4E8BEBCE188E67190218643899B8F5C044BEE243
'use strict';
import template from './tmSkillClassificationQuery.html-modified.js';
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
