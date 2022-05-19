// LINT_TAG 37C2E828635F15603BBA0DB1F597441EDC1AA779E74B6297649C953572C466EB
'use strict';
import template from './tmSkillClassification.html-modified.js';
import controller from './tmSkillClassification.controller';

let tmSkillClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmSkillClassificationComponent;