// LINT_TAG 358650FCAB04150884B84DBBB2B43D4CC953CD44D19C303567A27F209A24F73F
'use strict';
import template from './commodityCodeFormView.html!text';
import controller from './commodityCodeFormView.controller';

let commodityCodeFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default commodityCodeFormViewComponent;
