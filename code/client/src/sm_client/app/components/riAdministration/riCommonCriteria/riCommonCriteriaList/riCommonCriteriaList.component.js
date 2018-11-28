// LINT_TAG 65758FB76B28957742D868C5376233B2682220E077E10B0FC859A9239D4F5DD7
'use strict';
import template from './riCommonCriteriaList.html!text';
import controller from './riCommonCriteriaList.controller';

let riCommonCriteriaListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCommonCriteriaListComponent;
