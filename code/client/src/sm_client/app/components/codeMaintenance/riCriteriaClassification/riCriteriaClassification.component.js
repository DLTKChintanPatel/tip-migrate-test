// LINT_TAG 7B55F795E9FCC527E74FF599B21FEFC50A6BB2A5F7B46A319CA5BD492B997A46
'use strict';
import template from './riCriteriaClassification.html!text';
import controller from './riCriteriaClassificationState.controller';

let riCriteriaClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationComponent;