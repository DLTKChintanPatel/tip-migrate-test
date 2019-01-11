// LINT_TAG C103C40C91982A4F4F3DC89BFF1562E145D5AD26D70EED66AA46052477F69CDF
'use strict';
import template from './standardTextFormView.html!text';
import controller from './standardTextFormView.controller';

let standardTextFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardTextFormViewComponent;
