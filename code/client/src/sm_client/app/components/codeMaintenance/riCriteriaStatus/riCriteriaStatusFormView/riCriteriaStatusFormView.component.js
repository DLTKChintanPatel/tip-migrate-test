// LINT_TAG A515C6E4AF41AEC15CF1EF2241047C47C277310D95D976128FE5120C85A33162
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
