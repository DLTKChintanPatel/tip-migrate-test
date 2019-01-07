// LINT_TAG 8128005663A4A6170D51106A5E78D884BC6801ED0B11E35B6AACDD75CBD555CA
'use strict';
import template from './riCriteriaStatusFormView.html!text';
import controller from './riCriteriaStatusFormView.controller';

let riCriteriaStatusFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riCriteriaStatusFormViewComponent;
