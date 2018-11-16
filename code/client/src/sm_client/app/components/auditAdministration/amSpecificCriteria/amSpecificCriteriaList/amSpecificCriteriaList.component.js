// LINT_TAG 66399E132AB0323425E84433F492CBF76C814791B069C3A282511EDAFFD3C5D
'use strict';
import template from './amSpecificCriteriaList.html!text';
import controller from './amSpecificCriteriaList.controller';

let amSpecificCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default amSpecificCriteriaListComponent;
