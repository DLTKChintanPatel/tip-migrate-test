// LINT_TAG D6E4BA55614FC28423A4AD9FA22882AB5146D4068BFFEDA25A8A11A555227D2
'use strict';
import template from './assetLimitationList.html!text';
import controller from './assetLimitationList.controller';

let assetLimitationListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetLimitationListComponent;
