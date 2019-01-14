// LINT_TAG 3785CF819A14A81C9F3B1BE92D1D5B338F17335AA92532F4B95C97250077BE7F
'use strict';
import template from './manufacturerSiteFormView.html!text';
import controller from './manufacturerSiteFormView.controller';

let manufacturerSiteFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default manufacturerSiteFormViewComponent;
