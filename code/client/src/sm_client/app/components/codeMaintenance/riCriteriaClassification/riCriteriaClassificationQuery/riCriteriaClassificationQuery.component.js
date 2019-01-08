// LINT_TAG 6FF971E5B22ABBA3B19F2EB6B0F4EC505753DA596B461349BD71FEFE42018984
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