// LINT_TAG 51B87A3EE8B749D393B2FBC1573496D52FBCD5D1093E08FB7AAB3EB673C4B3C8
'use strict';
import template from './riCriteriaClassificationQuery.html!text';
import controller from './riCriteriaClassificationQuery.controller';

let riCriteriaClassificationQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaClassificationQueryComponent;