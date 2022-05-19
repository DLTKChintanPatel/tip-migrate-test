// LINT_TAG 2C5F60D36D92E35972EE12A2192B472BBCBFF4308AE295A518E19B9ABA37A5C4
'use strict';
import template from './riSkipLotGeneralFormView.html-modified.js';
import controller from './riSkipLotGeneralFormView.controller';

let riSkipLotGeneralFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riSkipLotGeneralFormViewComponent;
