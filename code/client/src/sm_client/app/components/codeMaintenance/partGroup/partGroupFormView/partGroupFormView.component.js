// LINT_TAG 3E82EB9B9CD10B010B3833503C224114A1BD0D6091DC078A92001BFFB379D931
'use strict';
import template from './partGroupFormView.html!text';
import controller from './partGroupFormView.controller';

let partGroupFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupFormViewComponent;
