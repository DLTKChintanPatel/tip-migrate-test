// LINT_TAG 9FB68F45166BC6F3616E1A9F45B4A5A942D83FD9CACF0A2FB41211CE96E4D9B4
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
